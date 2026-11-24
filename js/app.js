(function () {
  const body = document.body;
  const buttons = document.querySelectorAll('.view-btn');
  const BREAKPOINT = 768;

  function setActive(view) {
    buttons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.view === view);
    });
  }

  function applyView(view) {
    body.classList.remove('is-desktop', 'is-mobile');
    body.classList.add(view === 'mobile' ? 'is-mobile' : 'is-desktop');
    setActive(view);
    localStorage.setItem('viewMode', view);
  }

  // Инициализация
  const saved = localStorage.getItem('viewMode');
  if (saved) {
    applyView(saved);
  } else {
    const isMobile = window.innerWidth < BREAKPOINT;
    applyView(isMobile ? 'mobile' : 'desktop');
  }

  // Клики по кнопкам
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyView(btn.dataset.view);
    });
  });

  // Авто-переключение при ресайзе
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (!localStorage.getItem('viewMode')) {
        const isMobile = window.innerWidth < BREAKPOINT;
        applyView(isMobile ? 'mobile' : 'desktop');
      }
    }, 150);
  });
})();