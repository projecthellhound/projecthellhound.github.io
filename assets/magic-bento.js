/* ==========================================================================
   MagicBento (Vanilla Port of React Bits <MagicBento /> — Physics, Glow & Visuals)
   Zero build step / zero external deps — preserves exact cursor border glow,
   spotlight, spring tilt, click wave propagation, and animated vector visuals.
   ========================================================================== */
(function () {
  const THEMES = {
    dark: {
      '--mb-surface': 'rgba(10, 10, 12, 0.34)',
      '--mb-edge': 'rgba(255, 255, 255, 0.1)',
      '--mb-highlight': 'rgba(255, 255, 255, 0.04)',
      '--mb-shadow': '0 16px 36px -24px rgba(0, 0, 0, 0.65)',
      '--mb-tile': 'rgba(255, 255, 255, 0.045)',
      '--mb-tile-edge': 'rgba(255, 255, 255, 0.1)',
      '--mb-tile-highlight': 'rgba(255, 255, 255, 0.08)',
      '--mb-tile-shadow': '0 4px 10px -4px rgba(0, 0, 0, 0.5)',
      '--mb-well': 'rgba(255, 255, 255, 0.025)',
      '--mb-well-edge': 'rgba(255, 255, 255, 0.08)',
      '--mb-ink': '#f4f4f5',
      '--mb-muted': 'rgba(244, 244, 245, 0.68)',
      '--mb-faint': 'rgba(244, 244, 245, 0.32)',
      '--mb-line': 'rgba(244, 244, 245, 0.12)',
      '--mb-secondary': '#a1a1aa',
      '--mb-secondary-ink': '#101012',
      '--mb-cursor-stroke': 'rgba(10, 10, 12, 0.9)',
      '--mb-ring': 'rgba(10, 10, 12, 0.85)',
      '--mb-focus': 'rgba(255, 75, 43, 0.55)',
      '--mb-glow-alpha': 0.88,
      '--mb-spot-alpha': 0.08
    }
  };

  const MIN_CELL = 150;
  const MIN_PAIR = 200;
  const STAGGER = 80;
  const TILT_FACTOR = 8; // Matches TiltCard rotationFactor={8}
  const MAGNET = 6;
  const CHART = [3.1, 3.8, 3.5, 4.9, 4.4, 5.8, 5.3, 6.9, 6.5, 8.2, 10.6, 15.0];
  const BARS = [42, 58, 49, 71, 63, 94, 80];

  const REPLAY_NAMES = new Set([
    'magic-bento-draw',
    'magic-bento-fade',
    'magic-bento-grow',
    'magic-bento-pop',
    'magic-bento-select',
    'magic-bento-wait',
    'magic-bento-run',
    'magic-bento-check',
    'magic-bento-rail',
    'magic-bento-switch-track',
    'magic-bento-switch-knob'
  ]);

  const FLOW_NAMES = new Set([
    'magic-bento-wait',
    'magic-bento-run',
    'magic-bento-check',
    'magic-bento-rail',
    'magic-bento-fade'
  ]);

  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

  function parseRgb(val) {
    if (!val) return [255, 75, 43];
    const text = String(val).trim();
    const hex = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(text);
    if (hex) {
      const full = hex[1].length === 3 ? hex[1].replace(/./g, c => c + c) : hex[1];
      return [0, 2, 4].map(i => parseInt(full.slice(i, i + 2), 16));
    }
    const nums = text.match(/[\d.]+/g);
    if (nums && nums.length >= 3) return nums.slice(0, 3).map(n => clamp(Math.round(parseFloat(n)), 0, 255));
    return [255, 75, 43];
  }

  function inkFor(rgb) {
    const [r, g, b] = rgb.map(c => c / 255);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.55 ? '#121016' : '#ffffff';
  }

  function buildCurve(values, width, height) {
    const top = 6, bottom = 2;
    const low = Math.min(...values) * 0.7;
    const high = Math.max(...values);
    const points = values.map((v, i) => [
      (i / (values.length - 1)) * width,
      top + (1 - (v - low) / (high - low)) * (height - top - bottom)
    ]);
    const count = points.length;
    const slopes = [];
    for (let i = 0; i < count - 1; i++) {
      slopes.push((points[i + 1][1] - points[i][1]) / (points[i + 1][0] - points[i][0]));
    }
    const tangents = points.map((_, i) => {
      if (i === 0) return slopes[0];
      if (i === count - 1) return slopes[count - 2];
      return slopes[i - 1] * slopes[i] > 0 ? (slopes[i - 1] + slopes[i]) / 2 : 0;
    });
    for (let i = 0; i < count - 1; i++) {
      if (slopes[i] === 0) {
        tangents[i] = 0;
        tangents[i + 1] = 0;
        continue;
      }
      const a = tangents[i] / slopes[i];
      const b = tangents[i + 1] / slopes[i];
      const len = a * a + b * b;
      if (len > 9) {
        const s = 3 / Math.sqrt(len);
        tangents[i] = s * a * slopes[i];
        tangents[i + 1] = s * b * slopes[i];
      }
    }
    let line = `M${points[0][0].toFixed(2)},${points[0][1].toFixed(2)}`;
    const samples = [];
    for (let i = 0; i < count - 1; i++) {
      const [x0, y0] = points[i];
      const [x1, y1] = points[i + 1];
      const third = (x1 - x0) / 3;
      const c1 = [x0 + third, y0 + tangents[i] * third];
      const c2 = [x1 - third, y1 - tangents[i + 1] * third];
      line += ` C${c1[0].toFixed(2)},${c1[1].toFixed(2)} ${c2[0].toFixed(2)},${c2[1].toFixed(2)} ${x1.toFixed(2)},${y1.toFixed(2)}`;
      for (let step = 0; step < 12; step++) {
        const t = step / 12, u = 1 - t;
        samples.push([
          u * u * u * x0 + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * x1,
          u * u * u * y0 + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * y1
        ]);
      }
    }
    samples.push(points[count - 1]);
    const area = `${line} L${width.toFixed(2)},${height.toFixed(2)} L0,${height.toFixed(2)} Z`;
    return { line, area, samples };
  }

  function sampleAt(samples, x) {
    let i = 1;
    while (i < samples.length - 1 && samples[i][0] < x) i++;
    const [x0, y0] = samples[i - 1];
    const [x1, y1] = samples[i];
    const t = x1 === x0 ? 0 : clamp((x - x0) / (x1 - x0), 0, 1);
    return y0 + (y1 - y0) * t;
  }

  function createAnalyticsVisual() {
    const chart = document.createElement('div');
    chart.className = 'magic-bento__chart';
    chart.innerHTML = `
      <div class="magic-bento__figure">
        <span class="magic-bento__figure-value">15.0k+</span>
        <span class="magic-bento__figure-note">Disclosed Base</span>
      </div>
      <div class="magic-bento__plot">
        <span class="magic-bento__scrub"><span class="magic-bento__scrub-dot"></span></span>
      </div>
    `;
    const plot = chart.querySelector('.magic-bento__plot');
    const scrub = chart.querySelector('.magic-bento__scrub');
    const dot = chart.querySelector('.magic-bento__scrub-dot');
    const valEl = chart.querySelector('.magic-bento__figure-value');
    const noteEl = chart.querySelector('.magic-bento__figure-note');
    let svgEl = null;
    let shape = null;

    const redraw = () => {
      const w = plot.clientWidth;
      const h = plot.clientHeight;
      if (w < 8 || h < 8) return;
      shape = buildCurve(CHART, w, h);
      if (svgEl) svgEl.remove();
      svgEl = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svgEl.setAttribute('viewBox', `0 0 ${w} ${h}`);
      svgEl.setAttribute('aria-hidden', 'true');
      const area = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      area.setAttribute('class', 'magic-bento__chart-area');
      area.setAttribute('d', shape.area);
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      line.setAttribute('class', 'magic-bento__chart-line');
      line.setAttribute('d', shape.line);
      line.setAttribute('pathLength', '1');
      svgEl.append(area, line);
      plot.insertBefore(svgEl, scrub);
    };

    new ResizeObserver(redraw).observe(plot);
    const onScrub = e => {
      if (!shape) return;
      const rect = plot.getBoundingClientRect();
      const x = clamp(e.clientX - rect.left, 0, rect.width);
      const y = sampleAt(shape.samples, x);
      const pos = (x / Math.max(1, rect.width)) * (CHART.length - 1);
      const idx = Math.floor(pos);
      const nxt = Math.min(CHART.length - 1, idx + 1);
      const val = CHART[idx] + (CHART[nxt] - CHART[idx]) * (pos - idx);
      chart.dataset.scrub = '';
      scrub.style.transform = `translateX(${x.toFixed(1)}px)`;
      dot.style.transform = `translateY(${y.toFixed(1)}px)`;
      valEl.textContent = `${val.toFixed(1)}k`;
      noteEl.textContent = `Batch ${Math.round(pos) + 1}`;
    };
    const onRest = () => {
      delete chart.dataset.scrub;
      valEl.textContent = '15.0k+';
      noteEl.textContent = 'Disclosed Base';
    };
    chart.addEventListener('pointermove', onScrub);
    chart.addEventListener('pointerdown', onScrub);
    chart.addEventListener('pointerleave', onRest);
    return chart;
  }

  function createDashboardVisual() {
    const el = document.createElement('div');
    el.className = 'magic-bento__bars';
    el.innerHTML = `
      <div class="magic-bento__figure">
        <span class="magic-bento__figure-value">15 Systems</span>
        <span class="magic-bento__figure-note">Active Stack</span>
      </div>
      <div class="magic-bento__bars-plot">
        ${BARS.map((h, i) => `<span class="magic-bento__bar" ${h === Math.max(...BARS) ? 'data-peak=""' : ''} style="--h:${h / 100};--i:${i}"></span>`).join('')}
      </div>
    `;
    return el;
  }

  function createCollaborationVisual() {
    const el = document.createElement('div');
    el.className = 'magic-bento__collab magic-bento__well';
    const arrowSvg = `<svg width="16" height="18" viewBox="0 0 16 18" aria-hidden="true"><path d="M2.2 1.6 13.4 9.9c.5.4.3 1.2-.4 1.3l-4.6.6-2.2 4.2c-.3.6-1.2.5-1.4-.1L1.2 2.4c-.2-.6.5-1.1 1-.8Z" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
    el.innerHTML = `
      <span class="magic-bento__doc-title">Target Blackboard</span>
      <div class="magic-bento__lines">
        <span class="magic-bento__line" style="--w:92%"></span>
        <span class="magic-bento__line" style="--w:78%"></span>
        <span class="magic-bento__line" style="--w:86%"></span>
        <span class="magic-bento__line" style="--w:44%"></span>
        <span class="magic-bento__line magic-bento__line--gap" style="--w:88%"></span>
        <span class="magic-bento__line" style="--w:70%">
          <span class="magic-bento__selection" style="--from:18%;--span:58%"><span class="magic-bento__caret"></span></span>
        </span>
        <span class="magic-bento__line" style="--w:82%"></span>
      </div>
      <span class="magic-bento__cursor magic-bento__cursor--primary" style="--x:58%;--y:52%;--i:0;--path:magic-bento-path-a">
        ${arrowSvg}<span class="magic-bento__cursor-name">Spider</span>
      </span>
      <span class="magic-bento__cursor magic-bento__cursor--secondary" style="--x:30%;--y:24%;--i:1;--path:magic-bento-path-b">
        ${arrowSvg}<span class="magic-bento__cursor-name">Beast</span>
      </span>
    `;
    return el;
  }

  function createAutomationVisual() {
    const steps = [
      { label: 'DOM Crawl', time: '4s' },
      { label: 'AST Probe', time: '9s' },
      { label: 'Sandbox PoC', time: '14s' },
      { label: 'Verified Report', time: '2s' }
    ];
    const el = document.createElement('div');
    el.className = 'magic-bento__flow';
    el.style.setProperty('--n', String(steps.length));
    const branchIcon = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>`;
    const checkIcon = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
    el.innerHTML = `
      <div class="magic-bento__flow-trigger magic-bento__tile">
        <span class="magic-bento__flow-glyph">${branchIcon}</span>
        <span class="magic-bento__flow-copy">
          <span class="magic-bento__flow-name">Stream stdin / stdout</span>
          <span class="magic-bento__flow-meta magic-bento__flow-hash">httpx | spider | beast</span>
        </span>
      </div>
      <ol class="magic-bento__steps magic-bento__well">
        <span class="magic-bento__rail" aria-hidden="true"><span class="magic-bento__rail-fill"></span></span>
        ${steps.map((s, i) => `
          <li class="magic-bento__step" style="--i:${i}">
            <span class="magic-bento__status">
              <span class="magic-bento__pending"></span>
              <span class="magic-bento__spinner"></span>
              <span class="magic-bento__done">${checkIcon}</span>
            </span>
            ${s.label}
            <span class="magic-bento__step-time">${s.time}</span>
          </li>
        `).join('')}
      </ol>
    `;
    return el;
  }

  function createIntegrationVisual() {
    const apps = [
      { src: 'assets/tools/spider.png', x: '17%', y: '24%' },
      { src: 'assets/tools/cmdmap.png', x: '83%', y: '24%' },
      { src: 'assets/tools/x5sentry.png', x: '17%', y: '78%' },
      { src: 'assets/tools/agent389.png', x: '83%', y: '78%' }
    ];
    const el = document.createElement('div');
    el.className = 'magic-bento__hub';
    el.innerHTML = `
      <svg class="magic-bento__hub-links" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        ${apps.map(a => `<line x1="${parseFloat(a.x)}" y1="${parseFloat(a.y)}" x2="50" y2="51" pathLength="1" />`).join('')}
      </svg>
      ${apps.map((a, i) => `<span class="magic-bento__packet" style="--x:${a.x};--y:${a.y};--i:${i}"></span>`).join('')}
      ${apps.map((a, i) => `
        <span class="magic-bento__hub-node magic-bento__tile" style="--x:${a.x};--y:${a.y};--s:30px;--i:${i + 1}">
          <img src="${a.src}" alt="" style="width:72%;height:72%;object-fit:contain;">
        </span>
      `).join('')}
      <span class="magic-bento__hub-node magic-bento__tile" style="--x:50%;--y:51%;--s:38px;--i:0">
        <img src="assets/logo.png" alt="" style="width:70%;height:70%;object-fit:contain;">
      </span>
    `;
    return el;
  }

  function createSecurityVisual() {
    const keySvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>`;
    const shieldSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`;
    const el = document.createElement('div');
    el.className = 'magic-bento__shield';
    el.innerHTML = `
      <div class="magic-bento__setting magic-bento__tile">${keySvg}<span class="magic-bento__setting-label">Headless PoC</span><span class="magic-bento__switch" style="--i:0"></span></div>
      <div class="magic-bento__setting magic-bento__tile">${shieldSvg}<span class="magic-bento__setting-label">Scope Lock</span><span class="magic-bento__switch" style="--i:1"></span></div>
    `;
    return el;
  }

  const VISUAL_FACTORIES = {
    analytics: createAnalyticsVisual,
    dashboard: createDashboardVisual,
    collaboration: createCollaborationVisual,
    automation: createAutomationVisual,
    integration: createIntegrationVisual,
    security: createSecurityVisual
  };

  window.createMagicBento = function createMagicBento(root, opts = {}) {
    if (!root) return null;
    const items = opts.items || [];
    const baseCols = Math.max(1, Math.round(opts.columns ?? 4));
    const rowHeight = Math.max(120, Math.round(opts.rowHeight ?? 200));
    const gap = Math.max(0, opts.gap ?? 12);
    const corner = Math.max(0, opts.radius ?? 20);
    const glow = parseRgb(opts.glowColor || '#ff4b2b');
    const enableBorderGlow = opts.enableBorderGlow !== false;
    const enableSpotlight = opts.enableSpotlight !== false;
    const spotlightRadius = Math.max(40, opts.spotlightRadius ?? 300);
    const enableStars = Boolean(opts.enableStars);
    const particleCount = clamp(Math.round(opts.particleCount ?? 24), 0, 120);
    const enableTilt = opts.enableTilt !== false;
    const reverseTilt = opts.reverseTilt !== false;
    const enableMagnetism = Boolean(opts.enableMagnetism);
    const clickEffect = opts.clickEffect !== false;
    const intro = opts.intro !== false;
    const textAutoHide = opts.textAutoHide !== false;
    const disableAnimations = Boolean(opts.disableAnimations);
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const motion = !disableAnimations && !reduced;
    const playIntro = motion && intro;

    root.className = `magic-bento ${opts.className || ''}`.trim();
    if (textAutoHide) root.dataset.autohide = '';
    else delete root.dataset.autohide;
    if (motion) root.dataset.motion = '';
    else delete root.dataset.motion;
    if (playIntro) root.dataset.intro = '';
    else delete root.dataset.intro;

    Object.entries(THEMES.dark).forEach(([k, v]) => root.style.setProperty(k, v));
    root.style.setProperty('--mb-glow-rgb', glow.join(', '));
    root.style.setProperty('--mb-accent-rgb', glow.join(', '));
    root.style.setProperty('--mb-accent-ink', inkFor(glow));
    root.style.setProperty('--mb-radius', `${corner}px`);
    root.style.setProperty('--mb-inner-radius', `${Math.round(clamp(corner * 0.5, 6, 12))}px`);
    root.style.setProperty('--mb-pad', `${Math.round(clamp(corner * 0.85, 16, 22))}px`);
    root.style.setProperty('--mb-spot-size', `${spotlightRadius}px`);
    root.style.setProperty('--mb-border-size', `${Math.round(spotlightRadius * 0.75)}px`);
    root.style.gap = `${gap}px`;

    root.innerHTML = '';
    const cells = [];
    const cards = [];
    const starCanvases = [];

    items.forEach((entry, index) => {
      const cell = document.createElement('div');
      cell.className = 'magic-bento__cell';
      const card = document.createElement(entry.href ? 'a' : 'div');
      card.className = 'magic-bento__card';
      if (entry.href) {
        card.href = entry.href;
        if (entry.target) card.target = entry.target;
        if (entry.rel) card.rel = entry.rel;
      }
      if (entry.href || entry.onClick || opts.onItemClick) {
        card.dataset.clickable = '';
        if (!entry.href) {
          card.setAttribute('role', 'button');
          card.tabIndex = 0;
          if (entry.title) card.setAttribute('aria-label', entry.title);
        }
      }

      if (enableSpotlight) {
        const lightEl = document.createElement('span');
        lightEl.className = 'magic-bento__light';
        card.appendChild(lightEl);
      }

      if (enableStars) {
        const starEl = document.createElement('canvas');
        starEl.className = 'magic-bento__stars';
        starEl.setAttribute('aria-hidden', 'true');
        card.appendChild(starEl);
        starCanvases[index] = starEl;
      }

      const content = document.createElement('div');
      content.className = 'magic-bento__content';

      if (entry.customHtml) {
        content.innerHTML = entry.customHtml;
      } else {
        if (entry.label || entry.iconSvg) {
          const hdr = document.createElement('div');
          hdr.className = 'magic-bento__header';
          if (entry.iconSvg) {
            const ic = document.createElement('span');
            ic.className = 'magic-bento__icon';
            ic.innerHTML = entry.iconSvg;
            hdr.appendChild(ic);
          }
          if (entry.label) {
            const lbl = document.createElement('span');
            lbl.className = 'magic-bento__label';
            lbl.textContent = entry.label;
            hdr.appendChild(lbl);
          }
          content.appendChild(hdr);
        }
        if (entry.visual && VISUAL_FACTORIES[entry.visual]) {
          const vis = document.createElement('div');
          vis.className = 'magic-bento__visual';
          vis.setAttribute('aria-hidden', 'true');
          vis.appendChild(VISUAL_FACTORIES[entry.visual]());
          content.appendChild(vis);
        }
        if (entry.title || entry.description) {
          const txt = document.createElement('div');
          txt.className = 'magic-bento__text';
          if (entry.title) {
            const h3 = document.createElement('h3');
            h3.className = 'magic-bento__title';
            h3.textContent = entry.title;
            txt.appendChild(h3);
          }
          if (entry.description) {
            const p = document.createElement('p');
            p.className = 'magic-bento__description';
            p.textContent = entry.description;
            txt.appendChild(p);
          }
          content.appendChild(txt);
        }
      }

      const rim = document.createElement('span');
      rim.className = 'magic-bento__rim';
      const border = document.createElement('span');
      border.className = 'magic-bento__border';
      card.append(content, rim, border);

      if (entry.onClick || opts.onItemClick) {
        card.addEventListener('click', e => {
          entry.onClick?.(e, card);
          opts.onItemClick?.(entry, index, card);
        });
      }

      cell.appendChild(card);
      root.appendChild(cell);
      cells.push(cell);
      cards.push(card);
    });

    let activeCols = baseCols;
    const autoRowHeight = opts.autoRowHeight ?? items.some(entry => Boolean(entry.customHtml));
    const applyGridCols = nextCols => {
      activeCols = nextCols;
      root.style.gridTemplateColumns = `repeat(${nextCols}, minmax(0, 1fr))`;
      root.style.gridAutoRows = (nextCols === 1 || autoRowHeight) ? `minmax(${rowHeight}px, auto)` : `${rowHeight}px`;
      items.forEach((entry, idx) => {
        const cell = cells[idx];
        if (!cell) return;
        const cSpan = Math.min(nextCols, Math.max(1, Math.round(entry.colSpan ?? 1)));
        const rSpan = nextCols === 1 ? 1 : Math.max(1, Math.round(entry.rowSpan ?? 1));
        cell.style.gridColumn = `span ${cSpan}`;
        cell.style.gridRow = `span ${rSpan}`;
      });
    };

    const pointer = { x: -1e5, y: -1e5, inside: false, down: -1 };
    const light = { x: -1e5, y: -1e5, near: 0, ready: false };
    const states = items.map(() => ({
      hot: 0, rx: 0, ry: 0, tx: 0, ty: 0,
      vrx: 0, vry: 0, vtx: 0, vty: 0,
      press: 1, vpress: 0, stars: 0, particles: null, active: false, written: {}
    }));
    const wave = { x: 0, y: 0, t: -1, duration: 1.1, reach: 800 };
    let rects = [];
    let bounds = null;
    let dirty = true;
    let raf = 0;
    let last = 0;
    let visible = true;
    let entered = !playIntro;
    const lastFlow = [];

    const write = (el, st, name, val) => {
      if (st.written[name] === val) return;
      st.written[name] = val;
      el.style.setProperty(name, val);
    };

    const measure = () => {
      dirty = false;
      bounds = root.getBoundingClientRect();
      rects = cells.map(c => c.getBoundingClientRect());
      if (enableStars) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        starCanvases.forEach((cv, i) => {
          const r = rects[i];
          if (!cv || !r) return;
          const w = Math.max(1, Math.round(r.width * dpr));
          const h = Math.max(1, Math.round(r.height * dpr));
          if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
        });
      }
    };

    const replay = (card, filter) => {
      if (!motion || !card.getAnimations) return;
      for (const anim of card.getAnimations({ subtree: true })) {
        const name = anim.animationName || '';
        const timing = anim.effect?.getTiming?.();
        const isFinite = timing ? timing.iterations !== Infinity : false;
        if (!filter.has(name) || !isFinite) continue;
        const target = anim.effect instanceof KeyframeEffect ? anim.effect.target : null;
        if (target instanceof Element && target.classList.contains('magic-bento__cursor')) continue;
        anim.currentTime = 0;
        anim.play();
      }
    };

    const startWave = (x, y, dur) => {
      if (!motion || !bounds) return;
      wave.x = x; wave.y = y; wave.t = 0; wave.duration = dur;
      wave.reach = Math.max(
        Math.hypot(x - bounds.left, y - bounds.top),
        Math.hypot(x - bounds.right, y - bounds.top),
        Math.hypot(x - bounds.left, y - bounds.bottom),
        Math.hypot(x - bounds.right, y - bounds.bottom)
      ) + 140;
    };

    const frame = now => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      if (dirty) measure();
      let busy = false;

      const margin = spotlightRadius * 0.5;
      const near = pointer.inside && bounds &&
        pointer.x > bounds.left - margin && pointer.x < bounds.right + margin &&
        pointer.y > bounds.top - margin && pointer.y < bounds.bottom + margin ? 1 : 0;

      if (!light.ready && near) { light.x = pointer.x; light.y = pointer.y; light.ready = true; }
      const follow = 1 - Math.exp(-dt / 0.05);
      light.x += (pointer.x - light.x) * follow;
      light.y += (pointer.y - light.y) * follow;
      const fade = 1 - Math.exp(-dt / (near > light.near ? 0.12 : 0.4));
      light.near += (near - light.near) * fade;
      if (Math.abs(near - light.near) < 0.002) light.near = near;
      else busy = true;
      if (Math.abs(pointer.x - light.x) + Math.abs(pointer.y - light.y) > 0.3) busy = true;

      let waveRadius = 0, waveAlpha = 0;
      if (wave.t >= 0) {
        wave.t += dt;
        const p = Math.min(1, wave.t / wave.duration);
        waveRadius = wave.reach * (1 - Math.pow(1 - p, 2.2));
        waveAlpha = Math.pow(1 - p, 1.3);
        if (p >= 1) { wave.t = -1; waveAlpha = 0; }
        else busy = true;
      }

      cards.forEach((card, i) => {
        const rect = rects[i];
        const st = states[i];
        if (!card || !rect) return;
        const lx = light.x - rect.left;
        const ly = light.y - rect.top;
        const px = pointer.x - rect.left;
        const py = pointer.y - rect.top;
        const inside = pointer.inside && entered && px >= 0 && py >= 0 && px <= rect.width && py <= rect.height;

        if (inside !== st.active) {
          st.active = inside;
          if (inside) {
            card.dataset.active = '';
            if (now - (lastFlow[i] || -1e9) > 3200 && card.querySelector('.magic-bento__steps')) {
              lastFlow[i] = now;
              replay(card, FLOW_NAMES);
            }
          } else delete card.dataset.active;
        }

        const hotTarget = inside && enableSpotlight ? 1 : 0;
        st.hot += (hotTarget - st.hot) * (1 - Math.exp(-dt / (hotTarget > st.hot ? 0.14 : 0.32)));
        if (Math.abs(hotTarget - st.hot) < 0.002) st.hot = hotTarget;
        else busy = true;

        const u = clamp(px / Math.max(1, rect.width), 0, 1) - 0.5;
        const v = clamp(py / Math.max(1, rect.height), 0, 1) - 0.5;
        const tilt = inside && enableTilt && motion;
        const magnet = inside && enableMagnetism && motion;
        const sign = reverseTilt ? -1 : 1;
        const targets = [
          tilt ? sign * (-v * 2 * TILT_FACTOR) : 0,
          tilt ? sign * (u * 2 * TILT_FACTOR) : 0,
          magnet ? u * 2 * MAGNET : 0,
          magnet ? v * 2 * MAGNET : 0
        ];
        const keys = [['rx', 'vrx'], ['ry', 'vry'], ['tx', 'vtx'], ['ty', 'vty']];
        const steps = Math.max(1, Math.ceil(dt / (1 / 240)));
        const h = dt / steps;
        keys.forEach(([k, vel], idx) => {
          for (let step = 0; step < steps; step++) {
            st[vel] += (170 * (targets[idx] - st[k]) - 20 * st[vel]) * h;
            st[k] += st[vel] * h;
          }
          if (Math.abs(targets[idx] - st[k]) < 0.002 && Math.abs(st[vel]) < 0.01) {
            st[k] = targets[idx];
            st[vel] = 0;
          } else busy = true;
        });

        const pressTarget = pointer.down === i && clickEffect && motion ? 0.985 : 1;
        for (let step = 0; step < steps; step++) {
          st.vpress += (420 * (pressTarget - st.press) - 28 * st.vpress) * h;
          st.press += st.vpress * h;
        }
        if (Math.abs(pressTarget - st.press) < 0.0002 && Math.abs(st.vpress) < 0.001) {
          st.press = pressTarget;
          st.vpress = 0;
        } else busy = true;

        write(card, st, '--mb-x', `${lx.toFixed(1)}px`);
        write(card, st, '--mb-y', `${ly.toFixed(1)}px`);
        write(card, st, '--mb-near', (enableBorderGlow ? light.near : 0).toFixed(3));
        write(card, st, '--mb-hot', st.hot.toFixed(3));
        write(card, st, '--mb-rx', `${st.rx.toFixed(3)}deg`);
        write(card, st, '--mb-ry', `${st.ry.toFixed(3)}deg`);
        write(card, st, '--mb-tx', `${st.tx.toFixed(2)}px`);
        write(card, st, '--mb-ty', `${st.ty.toFixed(2)}px`);
        write(card, st, '--mb-press', st.press.toFixed(4));
        write(card, st, '--mb-wx', `${(wave.x - rect.left).toFixed(1)}px`);
        write(card, st, '--mb-wy', `${(wave.y - rect.top).toFixed(1)}px`);
        write(card, st, '--mb-wr', `${waveRadius.toFixed(1)}px`);
        write(card, st, '--mb-wa', waveAlpha.toFixed(3));
      });

      if (busy && visible) raf = requestAnimationFrame(frame);
    };

    const wake = () => {
      if (raf || !visible) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const cardIndex = target => {
      if (!(target instanceof Element)) return -1;
      const c = target.closest('.magic-bento__card');
      return c instanceof HTMLElement ? cards.indexOf(c) : -1;
    };

    new ResizeObserver(() => {
      const w = root.clientWidth;
      const fit = c => (w - gap * (c - 1)) / c;
      const next = fit(baseCols) >= MIN_CELL ? baseCols : baseCols >= 2 && fit(2) >= MIN_PAIR ? 2 : 1;
      applyGridCols(next);
      dirty = true;
      wake();
    }).observe(root);

    const enter = () => {
      entered = true;
      cells.forEach((cell, i) => {
        cell.style.setProperty('--mb-delay', `${i * STAGGER}ms`);
        cell.dataset.state = 'in';
      });
      if (dirty) measure();
      window.setTimeout(() => {
        if (bounds) startWave(bounds.left, bounds.top, 1.5);
        wake();
      }, 240);
      window.setTimeout(() => {
        cells.forEach(c => c.style.setProperty('--mb-delay', '0ms'));
      }, cells.length * STAGGER + 2200);
      wake();
    };

    if (playIntro && typeof IntersectionObserver !== 'undefined') {
      // On a tall phone layout, start each illustration near the viewport.
      const perCard = window.matchMedia('(max-width: 960px)').matches;
      const gate = new IntersectionObserver((entries, obs) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          obs.unobserve(entry.target);
          if (perCard) {
            entered = true;
            entry.target.dataset.state = 'in';
          } else {
            enter();
          }
        }
      }, perCard ? { rootMargin: '140px 0px' } : { threshold: 0.12 });
      if (perCard) cells.forEach(cell => gate.observe(cell));
      else gate.observe(root);
    } else {
      cells.forEach(c => {
        c.style.setProperty('--mb-delay', '0ms');
        c.dataset.state = 'in';
      });
    }

    new IntersectionObserver(entries => {
      visible = entries.some(e => e.isIntersecting);
      if (visible) { dirty = true; wake(); }
    }).observe(root);

    // A swipe has no hover position. Taps still trigger the click wave below.
    const trackPointer = e => {
      if (e.pointerType === 'touch') return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.inside = true;
      if (e.type === 'pointerdown') pointer.down = cardIndex(e.target);
      wake();
    };
    window.addEventListener('pointermove', trackPointer, { passive: true });
    window.addEventListener('pointerdown', trackPointer, { passive: true });
    window.addEventListener('pointerup', () => { if (pointer.down >= 0) { pointer.down = -1; wake(); } }, { passive: true });
    window.addEventListener('pointercancel', () => { if (pointer.down >= 0) { pointer.down = -1; wake(); } }, { passive: true });
    window.addEventListener('scroll', () => {
      dirty = true;
      if (pointer.inside || wave.t >= 0) wake();
    }, { passive: true, capture: true });
    document.addEventListener('pointerout', e => { if (!e.relatedTarget) { pointer.inside = false; pointer.down = -1; wake(); } });
    root.addEventListener('click', e => {
      const idx = cardIndex(e.target);
      const c = cards[idx];
      if (!c) return;
      if (clickEffect) {
        if (dirty) measure();
        const r = c.getBoundingClientRect();
        const cx = e.detail === 0 ? r.left + r.width / 2 : e.clientX;
        const cy = e.detail === 0 ? r.top + r.height / 2 : e.clientY;
        startWave(cx, cy, 1.1);
        replay(c, REPLAY_NAMES);
        lastFlow[idx] = performance.now();
      }
      wake();
    });

    applyGridCols(baseCols);
    return { wake };
  };
})();
