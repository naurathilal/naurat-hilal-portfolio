(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  const setMenuOpen = (open) => {
    if (!nav || !toggle) return;
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };

  toggle?.addEventListener('click', () => {
    const isOpen = nav?.classList.contains('open');
    setMenuOpen(!isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav?.classList.contains('open')) {
      setMenuOpen(false);
      toggle?.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (!nav?.classList.contains('open')) return;
    const target = event.target;
    if (target instanceof Node && !nav.contains(target) && !toggle?.contains(target)) {
      setMenuOpen(false);
    }
  });

  // Active navigation state on scroll
  const updateActiveNav = () => {
    const scrollMarker = window.scrollY + 130;
    let currentId = sections[0]?.id || 'home';

    for (const section of sections) {
      if (section.offsetTop <= scrollMarker) {
        currentId = section.id;
      }
    }

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20) {
      currentId = sections[sections.length - 1]?.id || currentId;
    }

    navLinks.forEach((link) => {
      const targetId = link.getAttribute('href')?.slice(1);
      link.classList.toggle('active', targetId === currentId);
    });
  };

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // Scroll-reveal animation
  const revealItems = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('visible'));
  }

  // Interactive filter for Key Interests
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const interestCards = Array.from(document.querySelectorAll('#interests .feature-card'));

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.getAttribute('data-filter') || 'all';
      filterButtons.forEach((btn) => btn.classList.toggle('active', btn === button));

      interestCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const visible = filter === 'all' || category === filter;
        card.classList.toggle('hidden', !visible);
      });
    });
  });

  // Copy email button
  const copyBtn = document.querySelector('.copy-email-btn');
  const copyStatus = document.querySelector('.copy-status');

  copyBtn?.addEventListener('click', async () => {
    const email = copyBtn.getAttribute('data-email');
    if (!email) return;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const input = document.createElement('input');
        input.value = email;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      if (copyStatus) {
        copyStatus.textContent = 'Email copied!';
        setTimeout(() => {
          copyStatus.textContent = '';
        }, 2500);
      }
    } catch {
      if (copyStatus) {
        copyStatus.textContent = email;
      }
    }
  });
})();
