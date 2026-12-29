(() => {
  const lamp = document.querySelector('#lamp');
  const page = document.documentElement;
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  let drag = null;
  let pending = false;

  function updateLabel() {
    const dark = page.dataset.theme === 'dark';
    lamp.setAttribute('aria-checked', dark);
    lamp.title = 'Click or pull for ' + (dark ? 'light' : 'dark') + ' theme';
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
    lamp.classList.remove('pulling');
    lamp.style.removeProperty('--pull');
    drag = null;
  }

  function toggle() {
    if (pending) return;
    pending = true;
    const pulled = drag && drag.distance > 10;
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
    if (pending || !event.isPrimary || event.button !== 0) return;
    lamp.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, y: event.clientY, distance: 0 };
  };
  lamp.onpointermove = event => {
    if (drag?.id !== event.pointerId) return;
    drag.distance = Math.max(0, Math.min(34, event.clientY - drag.y));
    lamp.style.setProperty('--pull', drag.distance);
  };
  lamp.onpointerup = event => {
    if (drag?.id === event.pointerId) toggle();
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
