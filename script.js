(() => {
  'use strict';
  document.documentElement.classList.add('enhanced');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const closeMenu = () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      closeMenu();
      toggle.focus();
    }
  });
  // Keep the active section visible without imposing continuous animation.
  const navLinks = [...nav.querySelectorAll('a')];
  const markNav = () => {
    const y = window.scrollY + Math.min(window.innerHeight * .38, 260);
    let active = navLinks[0];
    for (const link of navLinks) {
      const target = document.querySelector(link.hash);
      if (target.offsetTop <= y) active = link;
    }
    navLinks.forEach(link => {
      if (link === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => { markNav(); ticking = false; });
      ticking = true;
    }
  }, {passive: true});
  window.addEventListener('resize', markNav);
  markNav();

  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    }, {threshold: .08});
    document.querySelectorAll('.open-project, .about, .skill-card, .future, .contact').forEach(el => {
      // No initial fade on anything already visible.
      if (el.getBoundingClientRect().top > window.innerHeight) el.classList.add('reveal');
      observer.observe(el);
    });
  }

  // Project concepts stay visibly distinguished from production work.
  const projects = {
    mobile: {
      title: 'Mobile App Development',
      image: 'assets/concept-mobile.svg',
      description: 'An illustrative mobile experience focused on clear navigation, approachable interfaces and practical daily interactions.',
      features: ['Readable, mobile-first layouts', 'Intuitive navigation and action states', 'Thoughtful empty, loading and error states']
    },
    operations: {
      title: 'Operations Dashboard',
      image: 'assets/concept-dashboard.svg',
      description: 'A conceptual dashboard that turns complex operational information into a simple, decision-focused overview.',
      features: ['At-a-glance summary cards and trends', 'Structured data and clear visual hierarchy', 'Responsive experience for desktop and mobile']
    },
    wellness: {
      title: 'Fitness & Wellness App',
      image: 'assets/concept-wellness.svg',
      description: 'An illustrative wellness experience exploring habit tracking, progress visualization and friendly guidance.',
      features: ['Daily habit and activity patterns', 'Accessible progress feedback', 'Privacy-aware product thinking']
    }
  };
  const dialog = document.querySelector('#project-dialog');
  let previousFocus;
  document.querySelectorAll('[data-project]').forEach(button => {
    button.addEventListener('click', () => {
      const data = projects[button.dataset.project];
      if (!data) return;
      previousFocus = button;
      document.querySelector('#dialog-title').textContent = data.title;
      document.querySelector('#dialog-description').textContent = data.description;
      const image = document.querySelector('#dialog-image');
      image.src = data.image;
      image.alt = data.title + ' illustrative concept';
      const list = document.querySelector('#dialog-features');
      list.replaceChildren(...data.features.map(feature => {
        const item = document.createElement('li');
        item.textContent = feature;
        return item;
      }));
      dialog.showModal();
      dialog.scrollTop = 0;
      dialog.querySelector('.dialog-close').focus();
    });
  });
  dialog.querySelectorAll('.dialog-close').forEach(button => button.addEventListener('click', () => dialog.close()));
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => previousFocus?.focus());
  // A local animation of the planned agent flow, not a connection to running agents.
  const studioPlay = document.querySelector('#studio-play');
  const studioStatus = document.querySelector('#studio-status');
  const desks = [...document.querySelectorAll('#example-studio .desk')];
  const exampleSteps = ['Analyst: planning requirements', 'Developer: building a feature', 'Tester: verifying the example', 'Reviewer: reviewing the result'];
  let exampleTimer = null;
  let exampleIndex = -1;
  function clearExample(message) {
    if (exampleTimer !== null) window.clearTimeout(exampleTimer);
    exampleTimer = null;
    exampleIndex = -1;
    desks.forEach(desk => desk.classList.remove('example-active'));
    studioStatus.textContent = message;
    studioPlay.textContent = 'Play example →';
  }
  function showExampleStep() {
    exampleIndex += 1;
    if (exampleIndex >= desks.length) {
      clearExample('Illustrative sequence complete');
      return;
    }
    desks.forEach((desk, index) => desk.classList.toggle('example-active', index === exampleIndex));
    studioStatus.textContent = 'Example — ' + exampleSteps[exampleIndex];
    exampleTimer = window.setTimeout(showExampleStep, reducedMotion.matches ? 2300 : 1600);
  }
  studioPlay.addEventListener('click', () => {
    if (exampleTimer !== null) clearExample('Illustrative sequence stopped');
    else {
      studioPlay.textContent = 'Stop example';
      showExampleStep();
    }
  });
  document.querySelector('#year').textContent = new Date().getFullYear();
})();
