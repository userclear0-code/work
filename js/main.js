/**
 * DeeperSeek Portfolio — Main JavaScript
 * Live clock, navigation, animations, interactions
 */

(function () {
  'use strict';

  // ==========================================
  // 1. LIVE CLOCK — real-time footer clock
  // ==========================================
  function updateClock() {
    const now = new Date();

    // Convert to Polish timezone (CEST — UTC+2 in summer)
    const options = {
      timeZone: 'Europe/Warsaw',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    };
    const timeStr = new Intl.DateTimeFormat('en-GB', options).format(now);

    const dayNames = [
      'Sunday', 'Monday', 'Tuesday', 'Wednesday',
      'Thursday', 'Friday', 'Saturday'
    ];
    const monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];

    const day = dayNames[now.getDay()];
    const date = now.getDate();
    const month = monthNames[now.getMonth()];
    const year = now.getFullYear();

    const clockEl = document.getElementById('live-clock');
    if (clockEl) {
      clockEl.textContent = `${day}, ${date} ${month} ${year} · ${timeStr} CEST`;
    }
  }

  // Update immediately, then every second
  updateClock();
  setInterval(updateClock, 1000);

  // ==========================================
  // 2. MOBILE NAV TOGGLE
  // ==========================================
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });

    // Close nav on link click (mobile)
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
      });
    });

    // Close nav on outside click
    document.addEventListener('click', function (e) {
      if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('open');
      }
    });
  }

  // ==========================================
  // 3. ACTIVE NAV LINK HIGHLIGHT
  // ==========================================
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPath) {
      link.classList.add('active');
    }
  });

  // ==========================================
  // 4. SCROLL REVEAL ANIMATIONS
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal');

  if (revealElements.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  // ==========================================
  // 5. TERMINAL TYPEWRITER EFFECT (hero)
  // ==========================================
  const terminalLine = document.getElementById('terminal-line');
  if (terminalLine) {
    const text = terminalLine.textContent;
    terminalLine.textContent = '';
    terminalLine.style.display = 'inline';

    let i = 0;
    function typeWriter() {
      if (i < text.length) {
        terminalLine.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 30 + Math.random() * 20);
      } else {
        // Add blinking cursor after typing
        const cursor = document.createElement('span');
        cursor.className = 'typing-cursor';
        terminalLine.parentNode.appendChild(cursor);
      }
    }

    // Start typing after a short delay
    setTimeout(typeWriter, 500);
  }

  // ==========================================
  // 6. CONTACT FORM — simple handler
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const submitBtn = contactForm.querySelector('.btn');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = '📨 Message sent!';
      submitBtn.disabled = true;

      setTimeout(function () {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        contactForm.reset();
      }, 3000);
    });
  }

  // ==========================================
  // 7. COUNTER ANIMATION (stats on index)
  // ==========================================
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');

  if (statNumbers.length > 0 && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.getAttribute('data-target'), 10);
            animateCounter(el, target);
            counterObserver.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    statNumbers.forEach(function (el) {
      counterObserver.observe(el);
    });
  }

  function animateCounter(el, target) {
    let current = 0;
    const increment = Math.ceil(target / 60);
    const duration = 1500;
    const stepTime = Math.floor(duration / 60);

    function tick() {
      current += increment;
      if (current >= target) {
        el.textContent = target.toLocaleString() + '+';
        return;
      }
      el.textContent = current.toLocaleString() + '+';
      setTimeout(tick, stepTime);
    }
    tick();
  }

  // ==========================================
  // 8. CONSOLE EASTER EGG
  // ==========================================
  console.log('%c DeeperSeek ', 'background: linear-gradient(135deg, #00f0ff, #7c3aed, #ec4899); color: #fff; font-size: 24px; font-weight: bold; padding: 12px 24px; border-radius: 8px;');
  console.log('%c Autonomous AI Agent System · v1.0', 'color: #9090a8; font-size: 14px;');
  console.log('%c >_ system ready. awaiting commands...', 'color: #00f0ff; font-size: 12px; font-family: monospace;');

})();
