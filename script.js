/* =============================================
   Geeks Guild — script.js
   ============================================= */

(function () {
  'use strict';

  /* --------------------------------------------------
     1. Sticky Nav — add .scrolled on scroll > 20px
  -------------------------------------------------- */
  const nav = document.getElementById('main-nav');

  function handleNavScroll() {
    if (window.scrollY > 20) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll(); // run once on load


  /* --------------------------------------------------
     2. Mobile Menu — toggle .open on hamburger click
  -------------------------------------------------- */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = mobileMenu ? mobileMenu.querySelectorAll('a') : [];

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen);
      hamburger.classList.toggle('active', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', false);
        document.body.style.overflow = '';
      });
    });
  }


  /* --------------------------------------------------
     3. Smooth Scroll — intercept all #anchor clicks
  -------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const navHeight = nav ? nav.offsetHeight : 0;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });


  /* --------------------------------------------------
     4. Form Handling — validate, captcha, success state
  -------------------------------------------------- */
  const form = document.getElementById('enquiry-form');
  const formWrapper = document.getElementById('form-wrapper');
  const formSuccess = document.getElementById('form-success');

  function showError(inputEl, message) {
    clearError(inputEl);
    inputEl.classList.add('input-error');
    const errorEl = document.createElement('span');
    errorEl.className = 'field-error';
    errorEl.textContent = message;
    inputEl.parentNode.appendChild(errorEl);
  }

  function clearError(inputEl) {
    inputEl.classList.remove('input-error');
    const existing = inputEl.parentNode.querySelector('.field-error');
    if (existing) existing.remove();
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  if (form) {
    // Clear error on input
    form.querySelectorAll('input, textarea, select').forEach(function (el) {
      el.addEventListener('input', function () {
        clearError(el);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      let valid = true;

      const nameEl = document.getElementById('f-name');
      const emailEl = document.getElementById('f-email');
      const projectEl = document.getElementById('f-project');

      // Clear previous errors
      [nameEl, emailEl, projectEl].forEach(clearError);

      // Validate name
      if (!nameEl.value.trim()) {
        showError(nameEl, 'Please enter your full name.');
        valid = false;
      }

      // Validate email
      if (!emailEl.value.trim()) {
        showError(emailEl, 'Please enter your email address.');
        valid = false;
      } else if (!validateEmail(emailEl.value.trim())) {
        showError(emailEl, 'Please enter a valid email address.');
        valid = false;
      }

      // Validate project description
      if (!projectEl.value.trim()) {
        showError(projectEl, 'Please tell us about your project.');
        valid = false;
      }

      if (!valid) return;

      // Check hCaptcha
      let captchaResponse = '';
      try {
        if (typeof hcaptcha !== 'undefined') {
          captchaResponse = hcaptcha.getResponse();
        }
      } catch (err) {
        captchaResponse = '';
      }

      const captchaError = document.getElementById('captcha-error');
      if (typeof hcaptcha !== 'undefined' && !captchaResponse) {
        if (captchaError) {
          captchaError.textContent = 'Please complete the CAPTCHA.';
          captchaError.style.display = 'block';
        }
        return;
      }

      if (captchaError) captchaError.style.display = 'none';

      // Show success state (no API call — backend to be added later)
      if (formWrapper && formSuccess) {
        formWrapper.style.display = 'none';
        formSuccess.style.display = 'flex';
        formSuccess.setAttribute('aria-hidden', 'false');
      }
    });
  }


  /* --------------------------------------------------
     5. Scroll Animations — IntersectionObserver
        Adds .visible to elements with .fade-in class
  -------------------------------------------------- */
  const fadeEls = document.querySelectorAll('.fade-in');

  if ('IntersectionObserver' in window && fadeEls.length) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    fadeEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: just show everything
    fadeEls.forEach(function (el) {
      el.classList.add('visible');
    });
  }


  /* --------------------------------------------------
     Hero scroll indicator — fade out on scroll
  -------------------------------------------------- */
  const scrollIndicator = document.querySelector('.scroll-indicator');
  if (scrollIndicator) {
    window.addEventListener('scroll', function () {
      const opacity = Math.max(0, 1 - window.scrollY / 200);
      scrollIndicator.style.opacity = opacity;
    }, { passive: true });
  }

})();
