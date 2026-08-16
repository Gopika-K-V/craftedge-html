(() => {
  const header = document.querySelector('.site-header');
  const menu = document.querySelector('.menu-toggle');
  const panel = document.querySelector('.nav-panel');
  const setHeader = () => header.classList.toggle('scrolled', window.scrollY > 20);
  setHeader(); window.addEventListener('scroll', setHeader, { passive: true });
  const mobileMenuQuery = window.matchMedia('(max-width: 750px)');
  const setMobileMenuMode = () => {
    if (mobileMenuQuery.matches) {
      menu.setAttribute('data-bs-toggle', 'offcanvas');
      menu.setAttribute('data-bs-target', '#primary-menu');
    } else {
      window.bootstrap?.Offcanvas?.getInstance(panel)?.hide();
      menu.removeAttribute('data-bs-toggle');
      menu.removeAttribute('data-bs-target');
      menu.classList.remove('is-open');
      menu.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-label', 'Open navigation');
      document.body.classList.remove('menu-open');
      header.classList.remove('menu-is-open');
    }
  };
  setMobileMenuMode();
  mobileMenuQuery.addEventListener('change', setMobileMenuMode);

  panel.addEventListener('show.bs.offcanvas', () => {
    menu.classList.add('is-open');
    menu.setAttribute('aria-expanded', 'true');
    menu.setAttribute('aria-label', 'Close navigation');
    document.body.classList.add('menu-open');
    header.classList.add('menu-is-open');
  });
  panel.addEventListener('hidden.bs.offcanvas', () => {
    menu.classList.remove('is-open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open navigation');
    document.body.classList.remove('menu-open');
    header.classList.remove('menu-is-open');
  });
  panel.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    if (mobileMenuQuery.matches) window.bootstrap?.Offcanvas?.getOrCreateInstance(panel).hide();
  }));
  document.querySelector('#year').textContent = new Date().getFullYear();

  if (typeof Swiper !== 'undefined' && document.querySelector('.hero-swiper')) {
    new Swiper('.hero-swiper', {
      slidesPerView: 1,
      spaceBetween: 0,
      loop: true,
      speed: 700,
      grabCursor: true,
      simulateTouch: true,
      autoplay: { delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true },
      pagination: { el: '.hero-swiper .swiper-pagination', clickable: true },
      mousewheel: { forceToAxis: true, releaseOnEdges: true },
      keyboard: { enabled: true, onlyInViewport: true }
    });
  }

  document.querySelectorAll('[data-cta-toggle]').forEach((toggle) => {
    const container = toggle.closest('.quick-cta, .mobile-cta');
    if (!container) return;
    toggle.addEventListener('click', () => {
      const minimized = container.classList.toggle('is-minimized');
      toggle.setAttribute('aria-expanded', String(!minimized));
      toggle.setAttribute('aria-label', minimized ? 'Show all quick contact options' : 'Show fewer quick contact options');
    });
  });

  const footerAccordionButtons = document.querySelectorAll('.site-footer .accordion-button');
  const footerAccordionQuery = window.matchMedia('(max-width: 750px)');
  const setFooterAccordionMode = () => {
    footerAccordionButtons.forEach((button) => {
      const panel = document.querySelector(button.getAttribute('aria-controls') ? `#${button.getAttribute('aria-controls')}` : '');
      if (!panel) return;

      if (footerAccordionQuery.matches) {
        button.setAttribute('data-bs-toggle', 'collapse');
        button.setAttribute('data-bs-target', `#${panel.id}`);
        button.setAttribute('aria-expanded', 'false');
        button.classList.add('collapsed');
        panel.classList.remove('show', 'collapsing');
        panel.classList.add('collapse');
        panel.style.removeProperty('height');
      } else {
        const instance = window.bootstrap?.Collapse?.getInstance(panel);
        instance?.dispose();
        button.removeAttribute('data-bs-toggle');
        button.removeAttribute('data-bs-target');
        button.setAttribute('aria-expanded', 'true');
        button.classList.remove('collapsed');
        panel.classList.remove('show', 'collapsing');
        panel.classList.add('collapse');
        panel.style.removeProperty('height');
      }
    });
  };
  setFooterAccordionMode();
  footerAccordionQuery.addEventListener('change', setFooterAccordionMode);
})();
