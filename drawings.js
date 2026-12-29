// The sheet and the pointer coordinates share the center of the viewport as their origin.
(() => {
  const modal = document.querySelector('#drawings');
  const view = modal.querySelector('.sheet-view');
  const sheets = [...view.querySelectorAll('img')];
  const pointers = new Map();
  const maxZoom = 8;
  let index = 0, zoom = 1, x = 0, y = 0;

  function render() {
    const image = sheets[index];
    const width = view.clientWidth, height = view.clientHeight;
    if (!image.naturalWidth || !width || !height) return;
    const fit = Math.min(width / image.naturalWidth, height / image.naturalHeight);
    const limit = (value, excess) => {
      const edge = Math.max(0, excess / 2);
      return Math.max(-edge, Math.min(edge, value));
    };
    x = limit(x, image.naturalWidth * fit * zoom - width);
    y = limit(y, image.naturalHeight * fit * zoom - height);
    image.style.transform = `translate(${x}px, ${y}px) scale(${zoom})`;
    view.classList.toggle('zoomed', zoom > 1);
    modal.querySelector('output').value = Math.round(zoom * 100) + '%';
    modal.querySelector('[data-action="out"]').disabled = zoom === 1;
    modal.querySelector('[data-action="in"]').disabled = zoom === maxZoom;
  }

  function fitSheet() {
    zoom = 1;
    x = y = 0;
    render();
  }

  function showSheet(offset) {
    index = (index + offset + sheets.length) % sheets.length;
    sheets.forEach((image, i) => { image.hidden = i !== index; });
    modal.querySelector('h2').textContent = sheets[index].alt;
    modal.querySelector('.sheet-number').textContent = `${index + 1} - ${sheets.length}`;
    fitSheet();
  }

  function zoomAt(factor, cx = 0, cy = 0) {
    const next = Math.max(1, Math.min(maxZoom, zoom * factor));
    x = cx + (x - cx) * next / zoom;
    y = cy + (y - cy) * next / zoom;
    zoom = next;
    render();
  }

  document.querySelector('.open-drawings').onclick = () => {
    index = 0;
    showSheet(0);
    modal.showModal();
    fitSheet();
  };
  modal.onclose = () => pointers.clear();
  sheets.forEach(image => image.onload = render);
  new ResizeObserver(render).observe(view);

  const actions = {
    close: () => modal.close(),
    prev: () => showSheet(-1),
    next: () => showSheet(1),
    in: () => zoomAt(1.5),
    out: () => zoomAt(1 / 1.5),
    fit: fitSheet
  };
  modal.querySelectorAll('[data-action]').forEach(button => {
    button.onclick = actions[button.dataset.action];
  });
  modal.onclick = event => {
    if (event.target === modal) modal.close();
  };
  modal.onkeydown = event => {
    const step = 50;
    switch (event.key) {
      case '+': case '=': actions.in(); break;
      case '-': actions.out(); break;
      case '0': fitSheet(); break;
      case 'ArrowLeft': if (zoom === 1) return actions.prev(); x += step; break;
      case 'ArrowRight': if (zoom === 1) return actions.next(); x -= step; break;
      case 'ArrowUp': y += step; break;
      case 'ArrowDown': y -= step; break;
      default: return;
    }
    event.preventDefault();
    render();
  };

  function position(event) {
    const rect = view.getBoundingClientRect();
    return { x: event.clientX - rect.left - rect.width / 2, y: event.clientY - rect.top - rect.height / 2 };
  }
  view.addEventListener('wheel', event => {
    event.preventDefault();
    const point = position(event);
    const delta = event.deltaY * (event.deltaMode ? 16 : 1);
    zoomAt(Math.exp(-delta * .0025), point.x, point.y);
  }, { passive: false });

  view.onpointerdown = event => {
    if (event.button !== 0 || pointers.size >= 2) return;
    view.setPointerCapture(event.pointerId);
    pointers.set(event.pointerId, position(event));
  };
  view.onlostpointercapture = event => pointers.delete(event.pointerId);

  // Drag with one pointer. With two, scale around their moving midpoint.
  function gesture() {
    const [a, b] = pointers.values();
    if (!b) return { ...a, distance: 1 };
    return {
      x: (a.x + b.x) / 2, y: (a.y + b.y) / 2,
      distance: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y))
    };
  }
  view.onpointermove = event => {
    if (!pointers.has(event.pointerId)) return;
    const before = gesture();
    pointers.set(event.pointerId, position(event));
    const after = gesture();
    x += after.x - before.x;
    y += after.y - before.y;
    zoomAt(after.distance / before.distance, after.x, after.y);
  };
})();
