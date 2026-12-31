/* Shared behaviour for every page. */
(function () {
  // Mobile menu
  const nav = document.querySelector('.main-nav');
  const toggle = nav && nav.querySelector('.nav-toggle');
  if (toggle) {
    nav.classList.add('js-nav');
    const setOpen = open => {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
    document.addEventListener('click', e => { if (!nav.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); toggle.focus(); }
    });
  }

  // Leadership message language tabs
  document.querySelectorAll('.leader-card').forEach(card => {
    const tabs = card.querySelectorAll('.msg-tab');
    tabs.forEach(tab => tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-pressed', String(t === tab));
      });
      card.querySelectorAll('.msg-content').forEach(c =>
        c.classList.toggle('hidden', c.dataset.lang !== tab.dataset.lang));
    }));
  });

  // Copy buttons (bank details)
  document.querySelectorAll('.copy-btn').forEach(btn => {
    const icon = btn.innerHTML;
    btn.addEventListener('click', async () => {
      let ok = true;
      try { await navigator.clipboard.writeText(btn.dataset.copy); } catch (err) { ok = false; }
      btn.textContent = ok ? 'कॉपी झाले ✓' : 'कॉपी झाले नाही';
      setTimeout(() => { btn.innerHTML = icon; }, 1800);
    });
  });

  // Stats count up when they scroll into view (the real number stays in the HTML)
  const nums = document.querySelectorAll('.stat-num');
  if (nums.length && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      io.unobserve(target);
      const text = target.textContent, end = parseInt(text, 10), suffix = text.replace(/^\d+/, '');
      if (!end) return;
      const start = performance.now();
      const tick = now => {
        const t = Math.min((now - start) / 1400, 1);
        target.textContent = t < 1 ? Math.round(end * (1 - Math.pow(1 - t, 3))) + suffix : text;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }), { threshold: 0.4 });
    nums.forEach(n => io.observe(n));
  }
})();
