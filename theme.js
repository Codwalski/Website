(() => {
  const lamp = document.querySelector('#lamp');
  const cord = lamp.querySelector('svg');
  const page = document.documentElement;
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  let drag = null;
  let pending = false;

  function updateLabel() {
    const dark = page.dataset.theme === 'dark';
    lamp.setAttribute('aria-checked', dark);
    lamp.title = 'Click or drag up or down for ' + (dark ? 'light' : 'dark') + ' theme';
  }

  function switchLight() {
    const theme = page.dataset.theme === 'dark' ? 'light' : 'dark';
    page.dataset.theme = theme;
    updateLabel();
    try {
      localStorage.setItem('cody-theme', theme);
    } catch { /* Keep the switch working even if storage is disabled. */ }
    pending = false;
  }

  function release() {
    lamp.classList.remove('pulling', 'dragging');
    lamp.style.removeProperty('--pull');
    drag = null;
  }

  function toggle(pulled = false) {
    if (pending) return;
    pending = true;
    drag = null;

    function activate() {
      release();
      if (!motion.matches || !document.startViewTransition) {
        switchLight();
        return;
      }
      const bounds = lamp.querySelector('.glass').getBoundingClientRect();
      page.style.setProperty('--light-x', bounds.left + bounds.width / 2 + 'px');
      page.style.setProperty('--light-y', bounds.top + bounds.height / 2 + 'px');
      document.startViewTransition(switchLight);
    }

    if (pulled || !motion.matches) {
      activate();
    } else {
      lamp.classList.add('pulling');
      lamp.style.setProperty('--pull', '20');
      setTimeout(activate, 145);
    }
  }

  lamp.onpointerdown = event => {
    if (pending || drag || !event.isPrimary || event.button !== 0) return;
    lamp.setPointerCapture(event.pointerId);
    // Convert screen pixels to drawing units so the bulb follows the finger on mobile too.
    const scale = cord.viewBox.baseVal.height / cord.getBoundingClientRect().height;
    drag = { id: event.pointerId, y: event.clientY, scale, moved: false };
    lamp.classList.add('dragging');
  };
  lamp.onpointermove = event => {
    if (drag?.id !== event.pointerId) return;
    const distance = event.clientY - drag.y;
    if (Math.abs(distance) > 6) drag.moved = true;
    lamp.style.setProperty('--pull', Math.max(-31, Math.min(100, distance * drag.scale)));
  };
  lamp.onpointerup = event => {
    if (drag?.id !== event.pointerId) return;
    const pulled = Math.abs(event.clientY - drag.y) >= 12;
    // Drag back to the resting position to cancel without flipping the switch.
    if (drag.moved && !pulled) release();
    else toggle(pulled);
  };
  lamp.onlostpointercapture = event => {
    if (drag?.id === event.pointerId) release();
  };
  // Keyboard and assistive technology clicks have no pointer sequence.
  lamp.onclick = event => {
    if (event.detail === 0) toggle();
  };
  updateLabel();
})();
