/* ==========================================================================
   ActionSearchBar v2.0.0 (Vanilla Port of @kokonutui ActionSearchBar)
   Command Palette with Cmd/Ctrl+K, nested pages, fuzzy matching with highlights,
   Recent history, ResizeObserver height spring, and in-row spinner/check state.
   ========================================================================== */
(function () {
  const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
  const HOLD_MS = 400;
  const RECENT_LIMIT = 3;
  const WORD_BREAK = /[\s\-_/.]/;
  const WHITESPACE = /\s+/g;
  const APPLE_PLATFORM = /mac|iphone|ipad/i;

  const ICONS = {
    search: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    chevronRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    arrowUpRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    loader: '<svg class="asb-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>',
    terminal: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
    shield: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>',
    lock: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    globe: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',
    users: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    book: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/></svg>',
    copy: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    link: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    activity: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/></svg>',
    folder: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>'
  };

  function escHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function isWordStart(text, i) {
    return i === 0 || WORD_BREAK.test(text[i - 1] || '');
  }

  function nextWordStart(t, ch, from) {
    for (let j = from; j < t.length; j++) {
      if (t[j] === ch && isWordStart(t, j)) return j;
    }
    return from;
  }

  function subsequence(t, q, preferWordStarts) {
    const matches = [];
    let score = 0;
    let from = 0;
    for (const ch of q) {
      let i = t.indexOf(ch, from);
      if (i < 0) return null;
      const prev = matches.length ? matches[matches.length - 1] : undefined;
      if (preferWordStarts && (prev === undefined || i !== prev + 1)) {
        i = nextWordStart(t, ch, i);
      }
      score += prev !== undefined && i === prev + 1 ? 6 : 1;
      score += isWordStart(t, i) ? 8 : 0;
      score -= prev === undefined ? i * 0.5 : (i - prev - 1) * 0.2;
      matches.push(i);
      from = i + 1;
    }
    return { score, matches };
  }

  function fuzzyMatch(text, query) {
    if (!text) return null;
    const t = String(text).toLowerCase();
    const q = String(query || '').toLowerCase().replace(WHITESPACE, '');
    if (!q) return { score: 0, matches: [] };
    const at = t.indexOf(q);
    if (at >= 0) {
      const matches = Array.from({ length: q.length }, (_, k) => at + k);
      return { score: 100 - at + (isWordStart(t, at) ? 30 : 0), matches };
    }
    return subsequence(t, q, true) || subsequence(t, q, false);
  }

  function scoreEntry(entry, query) {
    const onLabel = fuzzyMatch(entry.item.label, query);
    if (onLabel) return onLabel;
    const extra = [
      ...entry.path.map(p => p.label),
      ...(entry.item.keywords || [])
    ].filter(Boolean);
    let best = null;
    for (const word of extra) {
      const hit = fuzzyMatch(word, query);
      if (hit && (best === null || hit.score > best)) best = hit.score;
    }
    return best === null ? null : { score: best / 2, matches: [] };
  }

  function flatten(items, path = []) {
    const out = [];
    for (const item of items) {
      out.push({ item, path });
      if (item.children) {
        out.push(...flatten(item.children, [...path, item]));
      }
    }
    return out;
  }

  function groupRows(rows, fallback) {
    const byGroup = new Map();
    for (const row of rows) {
      const label = (row.path[0] && row.path[0].group) || row.item.group || fallback || '';
      const list = byGroup.get(label) || [];
      list.push(row);
      byGroup.set(label, list);
    }
    return [...byGroup].map(([label, list]) => ({
      key: label || 'items',
      label: label || undefined,
      rows: list
    }));
  }

  function buildSections(page, rootItems, query, recent) {
    const items = page ? (page.children || []) : rootItems;
    const fallback = page ? page.label : undefined;

    if (!query.trim()) {
      const rows = items.map(item => ({
        item,
        path: [],
        key: item.id,
        matches: [],
        score: 0
      }));
      const sections = groupRows(rows, fallback);
      if (!page && recent.length > 0) {
        sections.unshift({
          key: 'recent',
          label: 'Recent',
          rows: recent.map(e => ({
            ...e,
            key: `recent-${e.item.id}`,
            matches: [],
            score: 0
          }))
        });
      }
      return sections;
    }

    const rows = [];
    for (const entry of flatten(items)) {
      const hit = scoreEntry(entry, query);
      if (hit) rows.push({ ...entry, key: entry.item.id, ...hit });
    }
    const sections = groupRows(rows, fallback);
    for (const section of sections) {
      section.rows.sort((a, b) => b.score - a.score);
    }
    return sections;
  }

  function findEntry(items, id) {
    return flatten(items).find(e => e.item.id === id);
  }

  function renderHighlighted(text, matches) {
    if (!matches || matches.length === 0) return escHtml(text);
    const hit = new Set(matches);
    const parts = [];
    for (let i = 0; i < text.length; i++) {
      const on = hit.has(i);
      const last = parts[parts.length - 1];
      if (last && last.on === on) last.text += text[i];
      else parts.push({ text: text[i], on });
    }
    return parts
      .map(p => (p.on ? `<b class="asb-match">${escHtml(p.text)}</b>` : escHtml(p.text)))
      .join('');
  }

  function renderRowEnd(item, status) {
    if (status === 'pending') return ICONS.loader;
    if (status === 'done') return ICONS.check;
    if (item.children) return ICONS.chevronRight;
    if (item.href) return ICONS.arrowUpRight;
    if (item.shortcut && item.shortcut.length) {
      return `<span class="asb-shortcuts" aria-hidden="true">${item.shortcut
        .map(k => `<kbd class="asb-kbd">${escHtml(k)}</kbd>`)
        .join('')}</span>`;
    }
    return '';
  }

  function isPaletteCombo(e) {
    return (e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && typeof e.key === 'string' && e.key.toLowerCase() === 'k';
  }

  function inOtherModal(focused, root) {
    const modal = focused && focused.closest ? focused.closest('[aria-modal="true"]') : null;
    return Boolean(modal && !modal.contains(root));
  }

  window.createActionSearchBar = function createActionSearchBar(mountEl, options = {}) {
    if (!mountEl) return null;

    const uid = `asb-${Math.random().toString(36).slice(2, 8)}`;
    const inputId = `${uid}-input`;
    const listboxId = `${uid}-listbox`;
    const optionId = idx => `${uid}-option-${idx}`;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMac = APPLE_PLATFORM.test(navigator.userAgent || '');

    let items = options.items || [];
    let recentIds = Array.isArray(options.defaultRecent) ? [...options.defaultRecent] : [];
    const onSelect = options.onSelect;
    const onOpenChange = options.onOpenChange;
    const shortcutGlobal = options.shortcut !== undefined ? options.shortcut : true;
    const label = options.label || 'Search arsenal & commands';
    const placeholder = options.placeholder || 'Search or jump to…';

    let open = Boolean(options.defaultOpen);
    let query = '';
    let stack = [];
    let activeIndex = 0;
    let running = null; // { key, phase: 'pending' | 'done' }
    let fadeNextOpen = false;
    let slideNext = 0;
    let springUntil = 0;
    let returnFocus = null;
    let holdTimer = null;
    let runToken = 0;
    let onScreen = true;
    let hovering = false;

    mountEl.innerHTML = `
      <div class="asb-backdrop" hidden></div>
      <div class="asb-root">
        <div class="asb-box">
          <div class="asb-input-row">
            <span class="asb-search-icon" aria-hidden="true">${ICONS.search}</span>
            <div class="asb-crumbs" aria-hidden="true"></div>
            <label class="asb-sr-only" for="${inputId}">${escHtml(label)}</label>
            <input
              id="${inputId}"
              class="asb-input"
              type="text"
              role="combobox"
              autocomplete="off"
              spellcheck="false"
              aria-autocomplete="list"
              aria-expanded="false"
              placeholder="${escHtml(placeholder)}"
            >
            <span class="asb-hotkeys" aria-hidden="true">
              <kbd class="asb-kbd">${isMac ? '⌘' : 'Ctrl'}</kbd>
              <kbd class="asb-kbd">K</kbd>
            </span>
          </div>
          <div class="asb-panel" hidden>
            <div class="asb-divider"></div>
            <div class="asb-body">
              <div class="asb-content">
                <div id="${listboxId}" class="asb-listbox" role="listbox" aria-label="Commands"></div>
                <p class="asb-empty" hidden></p>
              </div>
            </div>
            <div class="asb-footer">
              <span class="asb-footer-left">
                <span class="asb-nav-hint">
                  <kbd class="asb-kbd">↑</kbd>
                  <kbd class="asb-kbd">↓</kbd>
                  <span style="margin-right:6px">Navigate</span>
                </span>
                <kbd class="asb-kbd">↵</kbd>
                <span class="asb-enter-label">Open</span>
              </span>
              <span class="asb-footer-right">
                <span class="asb-back-hint" hidden>
                  <kbd class="asb-kbd">⌫</kbd>
                  <span style="margin-right:6px">Back</span>
                </span>
                <kbd class="asb-kbd">esc</kbd>
                <span>Close</span>
              </span>
            </div>
          </div>
        </div>
        <span class="asb-sr-only" aria-live="polite"></span>
      </div>
    `;

    const backdrop = mountEl.querySelector('.asb-backdrop');
    const root = mountEl.querySelector('.asb-root');
    const box = mountEl.querySelector('.asb-box');
    const crumbsEl = mountEl.querySelector('.asb-crumbs');
    const input = mountEl.querySelector('.asb-input');
    const hotkeysEl = mountEl.querySelector('.asb-hotkeys');
    const panel = mountEl.querySelector('.asb-panel');
    const body = mountEl.querySelector('.asb-body');
    const content = mountEl.querySelector('.asb-content');
    const listEl = mountEl.querySelector('.asb-listbox');
    const emptyEl = mountEl.querySelector('.asb-empty');
    const enterLabelEl = mountEl.querySelector('.asb-enter-label');
    const backHintEl = mountEl.querySelector('.asb-back-hint');
    const liveEl = mountEl.querySelector('[aria-live="polite"]');

    function getState() {
      const page = stack.length ? stack[stack.length - 1] : undefined;
      const recent = recentIds
        .map(id => findEntry(items, id))
        .filter(e => e !== undefined && !e.item.children)
        .slice(0, RECENT_LIMIT);
      const sections = buildSections(page, items, query, recent);
      const rows = sections.flatMap(s => s.rows);
      const highlighted = rows.length ? Math.max(0, Math.min(activeIndex, rows.length - 1)) : -1;
      const activeRow = open && highlighted >= 0 ? rows[highlighted] : undefined;
      return { page, recent, sections, rows, highlighted, activeRow };
    }

    let heightCtrl = null;
    const ro = new ResizeObserver(() => {
      if (!open) return;
      const h = `${content.offsetHeight}px`;
      if (heightCtrl && typeof heightCtrl.stop === 'function') heightCtrl.stop();
      if (!reduce && performance.now() < springUntil && body.animate) {
        heightCtrl = body.animate(
          [{ height: body.style.height || h }, { height: h }],
          { duration: 280, easing: EASE_OUT }
        );
        heightCtrl.onfinish = () => { body.style.height = h; };
      } else {
        body.style.height = h;
      }
    });
    ro.observe(content);

    function keepHighlightedInView(highlighted) {
      if (!open || highlighted < 0) return;
      const rowEl = document.getElementById(optionId(highlighted));
      if (!rowEl) return;
      const top = rowEl.offsetTop;
      const bottom = top + rowEl.offsetHeight;
      if (top < listEl.scrollTop + 6) {
        listEl.scrollTop = Math.max(0, top - 30);
      } else if (bottom > listEl.scrollTop + listEl.clientHeight - 6) {
        listEl.scrollTop = bottom - listEl.clientHeight + 6;
      }
    }

    function updateSelectionDOM(highlighted, rows) {
      listEl.querySelectorAll('.asb-row').forEach(el => {
        const idx = Number(el.dataset.index);
        const selected = idx === highlighted;
        el.setAttribute('aria-selected', selected ? 'true' : 'false');
      });
      const activeRow = highlighted >= 0 ? rows[highlighted] : undefined;
      if (activeRow) {
        input.setAttribute('aria-activedescendant', optionId(highlighted));
        enterLabelEl.textContent = activeRow.item.children ? 'Open' : 'Run';
      } else {
        input.removeAttribute('aria-activedescendant');
        enterLabelEl.textContent = 'Run';
      }
      keepHighlightedInView(highlighted);
    }

    function render(opts = {}) {
      const { page, sections, rows, highlighted, activeRow } = getState();

      box.classList.toggle('is-open', open);
      mountEl.classList.toggle('is-open', open);
      backdrop.hidden = !open;
      hotkeysEl.style.display = open ? 'none' : 'flex';
      panel.hidden = !open;

      input.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) input.setAttribute('aria-controls', listboxId);
      else input.removeAttribute('aria-controls');
      input.readOnly = running !== null;

      const pagePlaceholder = page
        ? (page.placeholder || `Search ${page.label.toLowerCase()}…`)
        : placeholder;
      input.placeholder = pagePlaceholder;

      // Breadcrumb stack chips
      crumbsEl.innerHTML = stack
        .map((p, i) => `
          <button
            type="button"
            class="asb-crumb"
            tabindex="-1"
            data-crumb-idx="${i}"
            aria-label="Back from ${escHtml(p.label)}"
          >${escHtml(p.label)}</button>
        `)
        .join('');
      crumbsEl.setAttribute('aria-hidden', stack.length ? 'false' : 'true');
      backHintEl.hidden = stack.length === 0;

      if (!open) {
        document.body.classList.remove('asb-mobile-open');
        return;
      }

      listEl.setAttribute('aria-busy', running && running.phase === 'pending' ? 'true' : 'false');
      listEl.setAttribute('aria-label', page ? page.label : 'Commands');

      let rowIndex = -1;
      let html = '';
      for (const section of sections) {
        const groupLabelId = section.label ? `${uid}-${section.key}` : '';
        html += `<div role="group" ${groupLabelId ? `aria-labelledby="${groupLabelId}"` : ''}>`;
        if (section.label) {
          html += `<div class="asb-section-label" id="${groupLabelId}" role="presentation">${escHtml(section.label)}</div>`;
        }
        for (const row of section.rows) {
          rowIndex += 1;
          const idx = rowIndex;
          const status = running && running.key === row.key ? running.phase : undefined;
          const disabled = running !== null && !status;
          const pathHtml = row.path
            .map(p => `<span class="asb-path-part">${escHtml(p.label)}<span aria-hidden="true"> › </span></span>`)
            .join('');
          html += `
            <div
              id="${optionId(idx)}"
              class="asb-row"
              role="option"
              data-index="${idx}"
              aria-selected="${idx === highlighted ? 'true' : 'false'}"
              aria-disabled="${disabled ? 'true' : 'false'}"
            >
              <span class="asb-row-icon" aria-hidden="true">${row.item.icon || ICONS.terminal}</span>
              <span class="asb-row-text">
                ${pathHtml}${renderHighlighted(row.item.label, row.matches)}
                ${row.item.children ? '<span class="asb-sr-only">, opens a page</span>' : ''}
              </span>
              <span class="asb-row-end">${renderRowEnd(row.item, status)}</span>
            </div>
          `;
        }
        html += '</div>';
      }

      listEl.innerHTML = html;
      emptyEl.hidden = rows.length > 0;
      if (rows.length === 0) {
        emptyEl.textContent = `No results for “${query.trim()}”`;
      }

      updateSelectionDOM(highlighted, rows);

      if (opts.fadeOpen && !reduce && panel.animate) {
        panel.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 120, easing: EASE_OUT });
      }
      if (slideNext !== 0 && !reduce && listEl.animate) {
        const dir = slideNext;
        slideNext = 0;
        listEl.animate(
          [
            { transform: `translateX(${dir * 14}px)`, opacity: 0 },
            { transform: 'none', opacity: 1 }
          ],
          { duration: 200, easing: EASE_OUT }
        );
      } else {
        slideNext = 0;
      }

      if (activeRow) {
        enterLabelEl.textContent = activeRow.item.children ? 'Open' : 'Run';
      }
    }

    function openPalette(source = 'pointer') {
      if (open) return;
      open = true;
      fadeNextOpen = source === 'pointer';
      activeIndex = 0;
      if (window.innerWidth <= 920) {
        document.body.classList.add('asb-mobile-open');
      }
      render({ fadeOpen: fadeNextOpen });
      fadeNextOpen = false;
      onOpenChange && onOpenChange(true);
    }

    function closePalette(restoreFocus) {
      window.clearTimeout(holdTimer);
      runToken += 1;
      running = null;
      open = false;
      query = '';
      input.value = '';
      stack = [];
      activeIndex = 0;
      document.body.classList.remove('asb-mobile-open');
      render();
      onOpenChange && onOpenChange(false);
      const target = returnFocus;
      returnFocus = null;
      if (restoreFocus && target && target.isConnected) {
        target.focus();
      }
    }

    function pushPage(item, source) {
      if (source === 'pointer') {
        slideNext = 1;
        springUntil = performance.now() + 180;
      }
      stack = [...stack, item];
      query = '';
      input.value = '';
      activeIndex = 0;
      liveEl.textContent = `${item.label}, ${(item.children || []).length} options`;
      render();
    }

    function popPage(source) {
      const left = stack.length ? stack[stack.length - 1] : null;
      if (!left) return;
      if (source === 'pointer') {
        slideNext = -1;
        springUntil = performance.now() + 180;
      }
      stack = stack.slice(0, -1);
      query = '';
      input.value = '';
      const page = stack.length ? stack[stack.length - 1] : undefined;
      const recent = recentIds
        .map(id => findEntry(items, id))
        .filter(e => e !== undefined && !e.item.children)
        .slice(0, RECENT_LIMIT);
      const back = buildSections(page, items, '', recent)
        .flatMap(s => s.rows)
        .findIndex(r => r.key === left.id);
      activeIndex = Math.max(0, back);
      liveEl.textContent = (page && page.label) || 'All commands';
      render();
      input.focus();
    }

    function finishRun(row, token) {
      if (token !== runToken) return;
      running = { key: row.key, phase: 'done' };
      liveEl.textContent = `${row.item.label}, done`;
      render();
      holdTimer = window.setTimeout(() => {
        if (token !== runToken) return;
        recentIds = [row.item.id, ...recentIds.filter(id => id !== row.item.id)].slice(0, RECENT_LIMIT);
        closePalette(returnFocus !== null);
      }, HOLD_MS);
    }

    function runRow(row) {
      runToken += 1;
      const token = runToken;
      const fullPath = [...stack, ...row.path];
      let result;
      try {
        result = onSelect ? onSelect(row.item, fullPath) : undefined;
      } catch (err) {
        running = null;
        return;
      }
      if (result && typeof result.then === 'function') {
        running = { key: row.key, phase: 'pending' };
        liveEl.textContent = `Running ${row.item.label}`;
        render();
        result.then(
          () => finishRun(row, token),
          () => {
            if (token === runToken) {
              running = null;
              liveEl.textContent = `${row.item.label} failed`;
              render();
            }
          }
        );
        return;
      }
      finishRun(row, token);
    }

    function choose(row, source) {
      if (running || !row) return;
      if (row.item.children) {
        pushPage(row.item, source);
      } else {
        runRow(row);
      }
    }

    // Crumb click
    crumbsEl.addEventListener('pointerdown', e => e.preventDefault());
    crumbsEl.addEventListener('click', e => {
      const btn = e.target.closest('.asb-crumb');
      if (!btn || running) return;
      const idx = Number(btn.dataset.crumbIdx);
      if (idx === stack.length - 1) popPage('pointer');
    });

    // Keep input focus on list press
    panel.addEventListener('pointerdown', e => e.preventDefault());

    listEl.addEventListener('click', e => {
      const rowEl = e.target.closest('.asb-row');
      if (!rowEl) return;
      const idx = Number(rowEl.dataset.index);
      const { rows } = getState();
      if (rows[idx]) choose(rows[idx], 'pointer');
    });

    listEl.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || running) return;
      const rowEl = e.target.closest('.asb-row');
      if (!rowEl) return;
      const idx = Number(rowEl.dataset.index);
      const { rows, highlighted } = getState();
      if (idx !== highlighted && rows[idx]) {
        activeIndex = idx;
        updateSelectionDOM(activeIndex, rows);
      }
    });

    backdrop.addEventListener('pointerdown', e => {
      e.preventDefault();
      closePalette(true);
    });

    root.addEventListener('pointerenter', e => {
      hovering = e.pointerType === 'mouse';
    });
    root.addEventListener('pointerleave', () => {
      hovering = false;
    });
    root.addEventListener('focusout', e => {
      const next = e.relatedTarget;
      if (open && !(next instanceof Node && root.contains(next))) {
        returnFocus = null;
        closePalette(false);
      }
    });

    input.addEventListener('pointerdown', e => {
      if (e.button === 0) openPalette('pointer');
    });

    input.addEventListener('input', () => {
      query = input.value;
      activeIndex = 0;
      if (!open) openPalette('keyboard');
      else render();
    });

    input.addEventListener('keydown', e => {
      if (running && e.key !== 'Tab') {
        e.preventDefault();
        return;
      }
      const { rows, highlighted, activeRow } = getState();
      switch (e.key) {
        case 'ArrowDown':
        case 'ArrowUp':
        case 'Home':
        case 'End':
          if (!open) {
            e.preventDefault();
            openPalette('keyboard');
            return;
          }
          if (!rows.length) return;
          e.preventDefault();
          if (e.key === 'Home') activeIndex = 0;
          else if (e.key === 'End') activeIndex = rows.length - 1;
          else {
            const step = e.key === 'ArrowDown' ? 1 : -1;
            activeIndex = (Math.max(highlighted, 0) + step + rows.length) % rows.length;
          }
          updateSelectionDOM(activeIndex, rows);
          break;
        case 'Enter':
          e.preventDefault();
          if (!open) openPalette('keyboard');
          else if (activeRow) choose(activeRow, 'keyboard');
          break;
        case 'Backspace':
          if (open && query === '' && stack.length > 0) {
            e.preventDefault();
            popPage('keyboard');
          }
          break;
        case 'Escape':
          if (open) {
            e.preventDefault();
            closePalette(true);
          } else if (query) {
            query = '';
            input.value = '';
          }
          break;
        default:
          break;
      }
    });

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry ? entry.isIntersecting : true;
    });
    io.observe(root);

    window.addEventListener('keydown', e => {
      if (e.defaultPrevented) return;
      const focused = document.activeElement;
      const focusedInside = focused instanceof Node && root.contains(focused);

      if (isPaletteCombo(e) && (onScreen || window.innerWidth <= 920)) {
        if (!(shortcutGlobal || focusedInside || hovering)) return;
        if (inOtherModal(focused, root)) return;
        e.preventDefault();
        e.stopPropagation();
        if (open) {
          closePalette(true);
        } else {
          if (focused instanceof HTMLElement && !focusedInside) returnFocus = focused;
          openPalette('keyboard');
          input.focus();
          input.select();
        }
        return;
      }

      // `/` quick-focus outside inputs/modals
      if (
        e.key === '/' &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes((focused && focused.tagName) || '') &&
        !inOtherModal(focused, root)
      ) {
        e.preventDefault();
        if (focused instanceof HTMLElement && !focusedInside) returnFocus = focused;
        openPalette('keyboard');
        input.focus();
      }
    }, true);

    render();

    return {
      open: (src = 'pointer') => {
        openPalette(src);
        setTimeout(() => { input.focus(); input.select(); }, 20);
      },
      close: () => closePalette(true),
      toggle: () => {
        if (open) closePalette(true);
        else {
          openPalette('keyboard');
          setTimeout(() => { input.focus(); input.select(); }, 20);
        }
      },
      setItems: nextItems => {
        items = nextItems || [];
        render();
      },
      destroy: () => {
        io.disconnect();
        ro.disconnect();
        window.clearTimeout(holdTimer);
      }
    };
  };

  window.ActionSearchIcons = ICONS;
})();
