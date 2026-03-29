/* ═══════════════════════════════════════════════════════════════════════════════════
   OBSIDIAN FINE DINING — JAVASCRIPT
   Features: Loader · Sticky Nav · Mobile Menu · Theme Toggle ·
             Scroll Reveal · Menu Tabs · Gallery Lightbox ·
             Testimonials Carousel · Form Validation · Scroll-to-Top
═══════════════════════════════════════════════════════════════════════════════════ */

'use strict';

/* ─── Wait for DOM ────────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {

  /* ════════════════════════════════════════════════════════
     1. LOADER
  ════════════════════════════════════════════════════════ */
  const loader = document.getElementById('loader');

  // Hide loader after page load (minimum 2s for animation)
  const hideLoader = () => {
    loader.classList.add('done');
    document.body.style.overflow = '';
    // Trigger initial reveal animations
    revealOnScroll();
  };

  // Prevent scroll during load
  document.body.style.overflow = 'hidden';

  if (document.readyState === 'complete') {
    setTimeout(hideLoader, 2200);
  } else {
    window.addEventListener('load', () => setTimeout(hideLoader, 2200));
  }


  /* ════════════════════════════════════════════════════════
     2. STICKY NAVBAR
  ════════════════════════════════════════════════════════ */
  const navbar = document.getElementById('navbar');

  const handleNavScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleNavScroll, { passive: true });


  /* ════════════════════════════════════════════════════════
     3. MOBILE MENU (HAMBURGER)
  ════════════════════════════════════════════════════════ */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('mobile-open');
    hamburger.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('mobile-open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
    });
  });


  /* ════════════════════════════════════════════════════════
     4. SMOOTH SCROLLING (polyfill for older browsers)
  ════════════════════════════════════════════════════════ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });


  /* ════════════════════════════════════════════════════════
     5. THEME TOGGLE (Dark ↔ Light)
  ════════════════════════════════════════════════════════ */
  const themeBtn = document.getElementById('themeToggle');

  // Restore saved preference
  if (localStorage.getItem('obsidian-theme') === 'light') {
    document.body.classList.add('light-mode');
    themeBtn.querySelector('i').className = 'ri-moon-line';
  }

  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    themeBtn.querySelector('i').className = isLight ? 'ri-moon-line' : 'ri-sun-line';
    localStorage.setItem('obsidian-theme', isLight ? 'light' : 'dark');
  });


  /* ════════════════════════════════════════════════════════
     6. SCROLL REVEAL ANIMATIONS (Intersection Observer)
  ════════════════════════════════════════════════════════ */
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target); // Only animate once
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -60px 0px'
  });

  const revealOnScroll = () => {
    revealElements.forEach(el => revealObserver.observe(el));
  };


  /* ════════════════════════════════════════════════════════
     7. MENU TABS
  ════════════════════════════════════════════════════════ */
  const menuTabs   = document.querySelectorAll('.menu-tab');
  const menuPanels = document.querySelectorAll('.menu-panel');

  menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      // Update active tab
      menuTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Update active panel with fade
      menuPanels.forEach(panel => {
        if (panel.id === `panel-${target}`) {
          panel.style.opacity = '0';
          panel.classList.add('active');
          requestAnimationFrame(() => {
            panel.style.transition = 'opacity 0.4s';
            panel.style.opacity = '1';
          });
        } else {
          panel.classList.remove('active');
        }
      });

      // Re-run reveal on newly visible cards
      panel_reveal();
    });
  });

  // Trigger reveal for newly shown menu items
  const panel_reveal = () => {
    document.querySelectorAll('.menu-panel.active .reveal-up:not(.revealed)').forEach(el => {
      revealObserver.observe(el);
    });
  };


  /* ════════════════════════════════════════════════════════
     8. GALLERY LIGHTBOX
  ════════════════════════════════════════════════════════ */
  const lightbox  = document.getElementById('lightbox');
  const lbImg     = document.getElementById('lbImg');
  const lbClose   = document.getElementById('lbClose');
  const lbPrev    = document.getElementById('lbPrev');
  const lbNext    = document.getElementById('lbNext');
  const galleryItems = document.querySelectorAll('.gallery-item');

  let currentGalleryIndex = 0;

  // Build array of src URLs for lightbox navigation
  const gallerySrcs = Array.from(galleryItems).map(item => item.dataset.src);

  const openLightbox = (index) => {
    currentGalleryIndex = index;
    lbImg.src = gallerySrcs[index];
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    lbImg.style.opacity = '0';
    lbImg.onload = () => {
      lbImg.style.transition = 'opacity 0.3s';
      lbImg.style.opacity = '1';
    };
  };

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    lbImg.src = '';
  };

  const navigateLightbox = (direction) => {
    currentGalleryIndex = (currentGalleryIndex + direction + gallerySrcs.length) % gallerySrcs.length;
    lbImg.style.opacity = '0';
    setTimeout(() => {
      lbImg.src = gallerySrcs[currentGalleryIndex];
    }, 150);
  };

  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
  });

  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', () => navigateLightbox(-1));
  lbNext.addEventListener('click', () => navigateLightbox(1));

  // Close on backdrop click
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape')      closeLightbox();
    if (e.key === 'ArrowLeft')   navigateLightbox(-1);
    if (e.key === 'ArrowRight')  navigateLightbox(1);
  });


  /* ════════════════════════════════════════════════════════
     9. TESTIMONIALS CAROUSEL
  ════════════════════════════════════════════════════════ */
  const track     = document.getElementById('testiTrack');
  const slides    = track ? track.querySelectorAll('.testi-slide') : [];
  const dotsWrap  = document.getElementById('testiDots');
  const prevBtn   = document.getElementById('testPrev');
  const nextBtn   = document.getElementById('testNext');

  if (slides.length > 0) {
    let current   = 0;
    let autoTimer = null;

    // Build dot indicators
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = `testi-dot${i === 0 ? ' active' : ''}`;
      dot.setAttribute('aria-label', `Go to review ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    });

    const dots = dotsWrap.querySelectorAll('.testi-dot');

    const goTo = (index) => {
      current = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    };

    const next = () => goTo(current + 1);
    const prev = () => goTo(current - 1);

    nextBtn.addEventListener('click', () => { next(); resetAuto(); });
    prevBtn.addEventListener('click', () => { prev(); resetAuto(); });

    // Auto-advance every 6 seconds
    const startAuto = () => { autoTimer = setInterval(next, 6000); };
    const resetAuto = () => { clearInterval(autoTimer); startAuto(); };

    startAuto();

    // Touch swipe support
    let touchStartX = 0;
    track.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    track.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 50) { diff > 0 ? next() : prev(); resetAuto(); }
    });
  }


  /* ════════════════════════════════════════════════════════
     10. RESERVATION FORM VALIDATION
  ════════════════════════════════════════════════════════ */
  const form        = document.getElementById('reservationForm');
  const formSuccess = document.getElementById('formSuccess');

  if (form) {

    // Helper: show/clear field error
    const setError = (fieldId, errId, msg) => {
      const field = document.getElementById(fieldId);
      const err   = document.getElementById(errId);
      if (msg) {
        field.classList.add('error');
        err.textContent = msg;
      } else {
        field.classList.remove('error');
        err.textContent = '';
      }
    };

    // Live validation on blur
    const validators = {
      fname:  () => {
        const val = document.getElementById('fname').value.trim();
        if (!val)            setError('fname', 'fnameErr', 'Please enter your full name.');
        else if (val.length < 2) setError('fname', 'fnameErr', 'Name must be at least 2 characters.');
        else                 setError('fname', 'fnameErr', '');
      },
      email:  () => {
        const val = document.getElementById('email').value.trim();
        const re  = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!val)        setError('email', 'emailErr', 'Please enter your email address.');
        else if (!re.test(val)) setError('email', 'emailErr', 'Please enter a valid email address.');
        else             setError('email', 'emailErr', '');
      },
      phone:  () => {
        const val = document.getElementById('phone').value.trim();
        if (!val) setError('phone', 'phoneErr', 'Please enter your phone number.');
        else      setError('phone', 'phoneErr', '');
      },
      guests: () => {
        const val = document.getElementById('guests').value;
        if (!val) setError('guests', 'guestsErr', 'Please select the number of guests.');
        else      setError('guests', 'guestsErr', '');
      },
      date:   () => {
        const val  = document.getElementById('date').value;
        const today = new Date().toISOString().split('T')[0];
        if (!val)        setError('date', 'dateErr', 'Please select a date.');
        else if (val < today) setError('date', 'dateErr', 'Please select a future date.');
        else             setError('date', 'dateErr', '');
      },
      time:   () => {
        const val = document.getElementById('time').value;
        if (!val) setError('time', 'timeErr', 'Please select a preferred time.');
        else      setError('time', 'timeErr', '');
      }
    };

    // Attach blur listeners
    Object.keys(validators).forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('blur', validators[id]);
    });

    // Set min date for date input to today
    const dateInput = document.getElementById('date');
    if (dateInput) {
      dateInput.min = new Date().toISOString().split('T')[0];
    }

    // Submit
    form.addEventListener('submit', e => {
      e.preventDefault();

      // Run all validators
      Object.values(validators).forEach(fn => fn());

      // Check if any errors remain
      const errors = form.querySelectorAll('.form-error');
      const hasErrors = Array.from(errors).some(e => e.textContent.trim() !== '');

      if (!hasErrors) {
        // Simulate async submission
        const submitBtn = form.querySelector('.form-submit');
        submitBtn.textContent = 'Sending…';
        submitBtn.disabled = true;

        setTimeout(() => {
          form.reset();
          formSuccess.classList.add('show');
          submitBtn.innerHTML = '<span>Confirm Reservation</span><i class="ri-arrow-right-line"></i>';
          submitBtn.disabled = false;

          // Auto-hide success message after 8 seconds
          setTimeout(() => formSuccess.classList.remove('show'), 8000);
        }, 1400);
      }
    });
  }


  /* ════════════════════════════════════════════════════════
     11. SCROLL-TO-TOP BUTTON
  ════════════════════════════════════════════════════════ */
  const scrollTopBtn = document.getElementById('scrollTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  }, { passive: true });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  /* ════════════════════════════════════════════════════════
     12. ACTIVE NAV LINK ON SCROLL (Highlight current section)
  ════════════════════════════════════════════════════════ */
  const navLinkEls = document.querySelectorAll('.nav-link');
  const sections   = document.querySelectorAll('section[id]');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinkEls.forEach(link => {
          link.style.color = link.getAttribute('href') === `#${id}`
            ? 'var(--gold)'
            : '';
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(sec => sectionObserver.observe(sec));


  /* ════════════════════════════════════════════════════════
     13. HERO PARALLAX (subtle scroll effect on hero image)
  ════════════════════════════════════════════════════════ */
  const heroImg = document.querySelector('.hero-img');

  if (heroImg && window.innerWidth > 768) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      const rate = scrolled * 0.3;
      heroImg.style.transform = `scale(1.06) translateY(${rate}px)`;
    }, { passive: true });
  }


  /* ════════════════════════════════════════════════════════
     14. NEWSLETTER FORM (basic UX)
  ════════════════════════════════════════════════════════ */
  const newsletterInput = document.querySelector('.newsletter-form input');
  const newsletterBtn   = document.querySelector('.newsletter-form button');

  if (newsletterBtn && newsletterInput) {
    newsletterBtn.addEventListener('click', () => {
      const email = newsletterInput.value.trim();
      const re    = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!email || !re.test(email)) {
        newsletterInput.style.borderColor = '#e07070';
        newsletterInput.placeholder = 'Enter a valid email…';
        setTimeout(() => {
          newsletterInput.style.borderColor = '';
          newsletterInput.placeholder = 'your@email.com';
        }, 2500);
        return;
      }

      newsletterBtn.innerHTML = '<i class="ri-check-line"></i>';
      newsletterInput.value = '';
      newsletterInput.placeholder = 'Thank you for subscribing!';
      newsletterInput.disabled = true;
      newsletterBtn.style.background = '#4cc96a';

      setTimeout(() => {
        newsletterBtn.innerHTML = '<i class="ri-send-plane-fill"></i>';
        newsletterInput.placeholder = 'your@email.com';
        newsletterInput.disabled = false;
        newsletterBtn.style.background = '';
      }, 4000);
    });
  }

}); // End DOMContentLoaded
