(() => {
  'use strict';

  const dialog = document.createElement('dialog');
  dialog.id = 'art-viewer';
  dialog.setAttribute('aria-labelledby', 'av-title');
  const button = (action, label, path) => `
    <button type="button" data-action="${action}" aria-label="${label}" title="${label}">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>
    </button>`;
  dialog.innerHTML = `
    <div class="av-head">
      <div id="av-title" aria-live="polite" aria-atomic="true">
        <span class="av-project"></span><span class="av-caption"></span>
      </div>
      ${button('close', 'Close', 'M4 4l16 16M20 4L4 20')}
    </div>
    <div class="av-stage">
      <div class="av-sheet"></div>
      <span class="av-status" role="status"></span>
    </div>
    <div class="av-tools">
      <div class="av-set">
        ${button('prev', 'Previous image', 'M22 12H2m8-8-8 8 8 8')}
        <span class="av-counter"></span>
        ${button('next', 'Next image', 'M2 12h20m-8-8 8 8-8 8')}
      </div>
      <div class="av-set">
        ${button('out', 'Zoom out', 'M4 12H20')}
        <span class="av-percent"></span>
        ${button('in', 'Zoom in', 'M4 12H20M12 4V20')}
        <button type="button" data-action="fit" aria-label="Fit image">Fit</button>
      </div>
    </div>`;
  document.body.append(dialog);
  const find = selector => dialog.querySelector(selector);
  const stage = find('.av-stage');
  const sheet = find('.av-sheet');
  const status = find('.av-status');
  const percent = find('.av-percent');
  const control = name => find(`[data-action="${name}"]`);
  const points = new Map();
  const center = {x: 0, y: 0};
  let items, index, trigger, activeImage, start, lastTap;
  let w, h, baseW, baseH, maxZoom, zoom = 1, x = 0, y = 0;

  // Coordinates are relative to the centre of the viewing area, in CSS pixels.
  function draw() {
    const width = baseW * zoom, height = baseH * zoom;
    const bound = (n, limit) => Math.sign(n) * Math.min(Math.abs(n), Math.max(0, limit));
    x = bound(x, (width - w) / 2);
    y = bound(y, (height - h) / 2);
    sheet.style.width = width + 'px';
    sheet.style.height = height + 'px';
    sheet.style.transform = `translate(${x + (w - width) / 2}px, ${y + (h - height) / 2}px)`;
    stage.classList.toggle('av-pannable', zoom > 1);
    percent.textContent = Math.round(zoom * 100) + '%';
    control('out').setAttribute('aria-disabled', zoom === 1);
    control('in').setAttribute('aria-disabled', zoom === maxZoom);
  }

  function resize() {
    if (!dialog.open || !stage.clientWidth || !stage.clientHeight) return;
    const item = items[index];
    const iw = item.frame?.width || activeImage?.naturalWidth || item.width;
    const ih = item.frame?.height || activeImage?.naturalHeight || item.height;
    w = stage.clientWidth;
    h = stage.clientHeight;
    const fit = Math.min(w / iw, h / ih);
    const ratio = baseW ? iw * fit / baseW : 1;
    baseW = iw * fit;
    baseH = ih * fit;
    maxZoom = Math.min(32, Math.max(6, 1.5 / fit));
    zoom = Math.min(zoom, maxZoom);
    x *= ratio;
    y *= ratio;
    draw();
  }
  new ResizeObserver(resize).observe(stage);

  function zoomAt(scale, to = center, from = to) {
    const next = Math.max(1, Math.min(maxZoom, scale));
    x = to.x + (x - from.x) * next / zoom;
    y = to.y + (y - from.y) * next / zoom;
    zoom = next;
    draw();
  }

  function resetGesture() {
    start = lastTap = null;
    points.clear();
  }

  function show(n) {
    index = (n + items.length) % items.length;
    const item = items[index];
    const number = n => String(n).padStart(2, '0');
    find('.av-project').textContent = item.project;
    find('.av-caption').textContent = item.caption;
    find('.av-counter').textContent = number(index + 1) + ' / ' + number(items.length);
    control('prev').disabled = control('next').disabled = items.length === 1;
    resetGesture();
    x = y = 0;
    zoom = 1;
    status.textContent = '';
    sheet.replaceChildren();
    sheet.style.overflow = item.frame ? 'hidden' : '';
    const full = activeImage = new Image();
    full.style.cssText = item.cropStyle;
    const preview = item.preview && item.preview !== item.src;
    if (preview) {
      const small = new Image();
      small.style.cssText = item.cropStyle;
      small.alt = item.alt;
      small.src = item.preview;
      sheet.append(small);
    }
    resize();
    full.alt = item.alt;
    full.onload = async () => {
      if (full !== activeImage) return;
      try { await full.decode(); } catch { /* The loaded image can still be displayed. */ }
      if (full !== activeImage) return;
      sheet.replaceChildren(full);
      resize();
    };
    full.onerror = () => {
      if (full !== activeImage) return;
      status.textContent = preview ? 'Full resolution unavailable' : 'Image unavailable';
    };
    full.src = item.src;
  }

  function open(list, n = 0) {
    if (!list.length) return;
    items = list;
    if (!dialog.open) {
      trigger = document.activeElement;
      dialog.showModal();
    }
    show(n);
  }

  function close() {
    if (!dialog.open) return;
    resetGesture();
    activeImage = items = null;
    sheet.replaceChildren();
    dialog.close();
    if (trigger?.isConnected) trigger.focus({preventScroll: true});
    trigger = null;
  }

  const actions = {
    close,
    prev: () => show(index - 1),
    next: () => show(index + 1),
    in: () => zoomAt(zoom * 1.5),
    out: () => zoomAt(zoom / 1.5),
    fit: () => zoomAt(1)
  };
  dialog.addEventListener('click', event => {
    const btn = event.target.closest('button');
    if (btn) actions[btn.dataset.action]();
  });
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    close();
  });
  dialog.addEventListener('keydown', event => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const key = { ArrowLeft: 'prev', ArrowRight: 'next', Escape: 'close',
      '+': 'in', '=': 'in', '-': 'out', '0': 'fit' }[event.key];
    if (!key) return;
    event.preventDefault();
    event.stopPropagation();
    actions[key]();
  });

  function position(event) {
    const box = stage.getBoundingClientRect();
    return {x: event.clientX - box.left - w / 2, y: event.clientY - box.top - h / 2};
  }
  stage.addEventListener('wheel', event => {
    event.preventDefault();
    const delta = event.deltaY * (event.deltaMode ? 16 : 1);
    zoomAt(zoom * Math.exp(-delta * (event.ctrlKey ? 0.01 : 0.0035)), position(event));
  }, {passive: false});

  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const mid = (a, b) => ({x: (a.x + b.x) / 2, y: (a.y + b.y) / 2});
  stage.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    stage.setPointerCapture(event.pointerId);
    const p = position(event);
    points.set(event.pointerId, p);
    start = points.size === 1 ? p : null;
    if (!start) lastTap = null;
  });
  stage.addEventListener('pointermove', event => {
    const old = points.get(event.pointerId);
    if (!old) return;
    const p = position(event);
    points.set(event.pointerId, p);
    if (points.size === 2) {
      const other = [...points.values()].find(q => q !== p);
      const ratio = distance(p, other) / Math.max(1, distance(old, other));
      zoomAt(zoom * ratio, mid(p, other), mid(old, other));
    } else if (points.size === 1 && zoom > 1) {
      zoomAt(zoom, p, old);
    }
  });
  stage.addEventListener('pointerup', event => {
    if (!points.delete(event.pointerId) || !start) return;
    const p = position(event);
    const dx = p.x - start.x, dy = p.y - start.y;
    start = null;
    if (zoom === 1 && Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.4)) {
      show(index + (dx < 0 ? 1 : -1));
    } else if (Math.hypot(dx, dy) < 6) {
      const now = performance.now();
      if (event.pointerType === 'mouse' ||
          (lastTap && now - lastTap.time < 320 && distance(p, lastTap) < 30)) {
        zoomAt(zoom > 1 ? 1 : 2.5, p);
        lastTap = null;
      } else {
        lastTap = {...p, time: now};
      }
    }
  });
  stage.addEventListener('pointercancel', resetGesture);
  stage.addEventListener('lostpointercapture', event => points.delete(event.pointerId));

  window.viewer = {open, close, isOpen: () => dialog.open};
})();
