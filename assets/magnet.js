/* ==========================================================================
   Magnet (Vanilla Port of React Bits <Magnet /> — Physics Spring & Arbitration)
   Mirrors exact DEFAULT_SPRING = { stiffness: 170, damping: 16, mass: 1 },
   nearest-winner arbitration, 1/120 sub-stepping, smoothstep pull & tilt.
   ========================================================================== */
(function () {
  const DEFAULT_SPRING = { stiffness: 170, damping: 16, mass: 1 };

  const smoothstep = (edge0, edge1, value) => {
    const t = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  };

  const registry = new Set();
  const field = { pointer: null, owner: null };
  let detach = null;

  const reach = (rect, pointer) => {
    const dx = pointer.x - (rect.left + rect.width / 2);
    const dy = pointer.y - (rect.top + rect.height / 2);
    const outside = Math.hypot(
      Math.max(0, Math.abs(dx) - rect.width / 2),
      Math.max(0, Math.abs(dy) - rect.height / 2)
    );
    return { dx, dy, outside };
  };

  const arbitrate = () => {
    let winner = null;
    let nearest = Infinity;
    let closest = Infinity;
    for (const entry of registry) {
      if (!entry.wrapper.isConnected) {
        registry.delete(entry);
        continue;
      }
      const s = entry.settings;
      let near = null;
      if (field.pointer && !s.disabled && !entry.reduce) {
        near = reach(entry.wrapper.getBoundingClientRect(), field.pointer);
        if (near.outside > s.padding) near = null;
      }
      if (!s.exclusive) {
        if (near || entry.active) entry.wake();
        continue;
      }
      if (!near) continue;
      const center = Math.hypot(near.dx, near.dy);
      if (near.outside < nearest || (near.outside === nearest && center < closest)) {
        winner = entry;
        nearest = near.outside;
        closest = center;
      }
    }
    const previous = field.owner;
    field.owner = winner;
    if (previous && previous !== winner) previous.wake();
    if (winner) winner.wake();
  };

  const attach = () => {
    const onPointerMove = event => {
      if (event.pointerType === 'touch') return;
      field.pointer = { x: event.clientX, y: event.clientY };
      arbitrate();
    };
    const onLeave = () => {
      field.pointer = null;
      arbitrate();
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', arbitrate, { passive: true, capture: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener('blur', onLeave);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', arbitrate, { capture: true });
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('blur', onLeave);
    };
  };

  window.createMagnet = function createMagnet(targetEl, options = {}) {
    if (!targetEl || targetEl.dataset.magnetMounted === '1') return null;
    targetEl.dataset.magnetMounted = '1';

    // Keep stationary outer wrapper around targetEl so getBoundingClientRect() never jitters
    const wrapper = document.createElement('span');
    wrapper.className = `magnet-wrapper${options.wrapperClassName ? ` ${options.wrapperClassName}` : ''}`;
    wrapper.style.position = 'relative';
    wrapper.style.display = 'inline-block';

    const parent = targetEl.parentNode;
    if (!parent) return null;
    parent.insertBefore(wrapper, targetEl);
    wrapper.appendChild(targetEl);

    const inner = targetEl;
    if (options.innerClassName) inner.classList.add(...options.innerClassName.split(/\s+/).filter(Boolean));
    inner.style.willChange = 'transform';

    const normalize = opts => ({
      padding: Math.max(0, opts.padding ?? 100),
      disabled: Boolean(opts.disabled),
      strength: Math.max(0.1, opts.magnetStrength ?? 2),
      maxOffset: opts.maxOffset,
      exclusive: opts.exclusive !== false,
      axis: opts.axis || 'both',
      tilt: opts.tilt ?? 0,
      scale: opts.scale ?? 1,
      stiffness: Math.max(1, opts.spring?.stiffness ?? DEFAULT_SPRING.stiffness),
      damping: Math.max(0, opts.spring?.damping ?? DEFAULT_SPRING.damping),
      mass: Math.max(0.01, opts.spring?.mass ?? DEFAULT_SPRING.mass),
      onActiveChange: opts.onActiveChange
    });

    const entry = {
      wrapper,
      settings: normalize(options),
      reduce: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false,
      wake: null,
      active: false
    };

    const current = { x: 0, y: 0, tiltX: 0, tiltY: 0, scale: 1 };
    const velocity = { x: 0, y: 0, tiltX: 0, tiltY: 0, scale: 0 };
    let active = false;
    let raf = 0;
    let last = 0;

    const solve = (target, dt) => {
      const s = entry.settings;
      let resting = true;
      Object.keys(current).forEach(key => {
        const force = s.stiffness * (target[key] - current[key]) - s.damping * velocity[key];
        velocity[key] += (force / s.mass) * dt;
        current[key] += velocity[key] * dt;
        const epsilon = key === 'scale' ? 0.001 : 0.05;
        if (Math.abs(target[key] - current[key]) > epsilon || Math.abs(velocity[key]) > epsilon) {
          resting = false;
        }
      });
      return resting;
    };

    const measure = () => {
      const s = entry.settings;
      const target = { x: 0, y: 0, tiltX: 0, tiltY: 0, scale: 1 };
      if (s.disabled || entry.reduce || !field.pointer) return { target, engaged: false };
      if (s.exclusive && field.owner !== entry) return { target, engaged: false };
      const rect = wrapper.getBoundingClientRect();
      const { dx, dy, outside } = reach(rect, field.pointer);
      if (outside > s.padding) return { target, engaged: false };
      const pull = s.padding > 0 ? 1 - smoothstep(s.padding * 0.5, s.padding, outside) : 1;
      let x = s.axis === 'y' ? 0 : (dx / s.strength) * pull;
      let y = s.axis === 'x' ? 0 : (dy / s.strength) * pull;
      if (s.maxOffset !== undefined && s.maxOffset !== null) {
        const length = Math.hypot(x, y);
        if (length > s.maxOffset) {
          x *= s.maxOffset / length;
          y *= s.maxOffset / length;
        }
      }
      const nx = Math.max(-1, Math.min(1, dx / Math.max(rect.width / 2, 1)));
      const ny = Math.max(-1, Math.min(1, dy / Math.max(rect.height / 2, 1)));
      target.x = x;
      target.y = y;
      target.tiltX = -ny * s.tilt * pull;
      target.tiltY = nx * s.tilt * pull;
      target.scale = 1 + (s.scale - 1) * pull;
      return { target, engaged: true };
    };

    const apply = () => {
      const { x, y, tiltX, tiltY, scale } = current;
      const turned = Math.abs(tiltX) > 0.01 || Math.abs(tiltY) > 0.01;
      inner.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)${
        turned ? ` perspective(800px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)` : ''
      }${Math.abs(scale - 1) > 0.0005 ? ` scale(${scale.toFixed(4)})` : ''}`;
    };

    const frame = now => {
      raf = 0;
      if (!wrapper.isConnected) {
        registry.delete(entry);
        return;
      }
      const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
      last = now;
      const { target, engaged } = measure();
      if (engaged !== active) {
        active = engaged;
        entry.active = engaged;
        if (engaged) wrapper.setAttribute('data-magnet-active', '');
        else wrapper.removeAttribute('data-magnet-active');
        entry.settings.onActiveChange?.(engaged);
      }
      const steps = Math.ceil(dt / (1 / 120));
      let resting = true;
      for (let i = 0; i < steps; i++) resting = solve(target, dt / steps);
      if (resting) {
        Object.keys(current).forEach(key => {
          current[key] = target[key];
          velocity[key] = 0;
        });
      }
      apply();
      if (!resting) raf = requestAnimationFrame(frame);
      else last = 0;
    };

    function wake() {
      if (!raf) raf = requestAnimationFrame(frame);
    }
    entry.wake = wake;

    registry.add(entry);
    if (!detach) detach = attach();

    return {
      update(next) {
        entry.settings = normalize(Object.assign({}, options, next || {}));
        arbitrate();
        wake();
      },
      destroy() {
        cancelAnimationFrame(raf);
        registry.delete(entry);
        if (field.owner === entry) field.owner = null;
        if (!registry.size && detach) {
          detach();
          detach = null;
        }
        inner.style.transform = '';
      }
    };
  };

  window.attachMagnets = function attachMagnets(selectorOrNodes, options = {}) {
    const nodes = typeof selectorOrNodes === 'string'
      ? document.querySelectorAll(selectorOrNodes)
      : selectorOrNodes;
    const instances = [];
    if (!nodes) return instances;
    nodes.forEach(el => {
      const inst = window.createMagnet(el, options);
      if (inst) instances.push(inst);
    });
    return instances;
  };
})();
