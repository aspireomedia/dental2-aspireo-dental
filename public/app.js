// Clinic finder + treatment tab interactions
(function () {
  const clinicNames = {
    kemang: 'Kemang clinic selected',
    gading: 'Kelapa Gading clinic selected',
    bsd: 'BSD clinic selected',
    bintaro: 'Bintaro clinic selected'
  };
  const finderCards = document.querySelectorAll('.finder-card');
  const pin = document.getElementById('finder-pin');
  finderCards.forEach((card) => {
    card.addEventListener('click', () => {
      finderCards.forEach((c) => c.classList.remove('is-active'));
      card.classList.add('is-active');
      if (pin) pin.textContent = clinicNames[card.dataset.clinic] || '';
    });
  });

  const tabBtns = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.tab-panel');
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach((b) => b.classList.remove('is-active'));
      panels.forEach((p) => p.classList.remove('is-active'));
      btn.classList.add('is-active');
      const panel = document.querySelector(`.tab-panel[data-panel="${btn.dataset.tab}"]`);
      if (panel) panel.classList.add('is-active');
    });
  });
})();

// Scroll-triggered section reveal
(function () {
  const revealEls = document.querySelectorAll('.reveal, .reveal-item');
  if (!revealEls.length) return;

  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach((el) => {
    // Stagger items within the same reveal-item group slightly
    observer.observe(el);
  });

  // Stagger doctor rows / finder cards within the same parent
  const groups = document.querySelectorAll('.finder-grid, .doctors .wrap');
  groups.forEach((group) => {
    const items = group.querySelectorAll('.reveal-item');
    items.forEach((item, i) => {
      item.style.transitionDelay = (i * 90) + 'ms';
    });
  });
})();
