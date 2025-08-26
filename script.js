    // Mobile menu toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const iconOpen = document.getElementById('icon-open');
    const iconClose = document.getElementById('icon-close');

    mobileToggle?.addEventListener('click', () => {
      const isOpen = !mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden');
      iconOpen.classList.toggle('hidden', !isOpen ? true : false);
      iconClose.classList.toggle('hidden', !isOpen ? false : true);
      mobileToggle.setAttribute('aria-expanded', String(!isOpen));
    });

    // Close mobile menu on ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu && !mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
        iconOpen.classList.remove('hidden');
        iconClose.classList.add('hidden');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });

    // Accordion behavior
    document.querySelectorAll('.accordion-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const content = btn.nextElementSibling;
        const sign = btn.querySelector('span:last-child');
        const isHidden = content.classList.contains('hidden');

        // Optional: close others
        document.querySelectorAll('.accordion-content').forEach((el) => {
          if (el !== content) el.classList.add('hidden');
        });
        document.querySelectorAll('.accordion-btn span:last-child').forEach((el) => {
          if (el !== sign) el.textContent = '+';
        });

        content.classList.toggle('hidden', !isHidden ? true : false);
        sign.textContent = isHidden ? '−' : '+';
      });
    });