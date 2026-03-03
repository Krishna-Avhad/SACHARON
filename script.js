/* ============================================
   AJIBOLA PORTFOLIO CLONE — SCRIPT.JS
   ============================================ */

(function () {
  'use strict';

  /* ---- Custom Cursor ---- */
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Cursor scale on interactive elements
  const interactives = document.querySelectorAll('a, button, .project-item, .skill-item');
  interactives.forEach((el) => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(2)';
      follower.style.transform = 'translate(-50%,-50%) scale(1.4)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(1)';
      follower.style.transform = 'translate(-50%,-50%) scale(1)';
    });
  });

  /* ---- Loader ---- */
  const loader = document.getElementById('loader');
  const loaderPercent = document.getElementById('loader-percent');

  let count = 0;
  const countTarget = 100;
  const countDuration = 2000;
  const interval = countDuration / countTarget;

  const counter = setInterval(() => {
    count++;
    if (loaderPercent) loaderPercent.textContent = count;
    if (count >= countTarget) {
      clearInterval(counter);
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = '';
        initScrollReveal();
      }, 300);
    }
  }, interval);

  document.body.style.overflow = 'hidden';

  /* ---- Navigation scroll behaviour ---- */
  const nav = document.getElementById('nav');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }, { passive: true });

  /* ---- Mobile Menu ---- */
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  let menuOpen = false;

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      menuOpen = !menuOpen;
      mobileMenu.classList.toggle('open', menuOpen);
      // Animate burger bars
      const spans = menuBtn.querySelectorAll('span');
      if (menuOpen) {
        spans[0].style.transform = 'translateY(6px) rotate(45deg)';
        spans[1].style.transform = 'translateY(-6px) rotate(-45deg) translateX(1px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.transform = '';
      }
      document.body.style.overflow = menuOpen ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('[data-close]').forEach((link) => {
      link.addEventListener('click', () => {
        menuOpen = false;
        mobileMenu.classList.remove('open');
        menuBtn.querySelectorAll('span').forEach((s) => s.style.transform = '');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---- Scroll Reveal ---- */
  function initScrollReveal() {
    const revealTargets = [
      '.section-header',
      '.project-item',
      '.about-left',
      '.about-right',
      '.contact-header',
      '.contact-body',
      '.footer-inner',
    ];

    const allReveal = document.querySelectorAll(revealTargets.join(','));
    allReveal.forEach((el) => el.classList.add('reveal'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    allReveal.forEach((el) => observer.observe(el));
  }

  /* ---- Project item parallax on mouse move ---- */
  const projectItems = document.querySelectorAll('.project-item');
  projectItems.forEach((item) => {
    const img = item.querySelector('.project-img');
    if (!img) return;

    item.addEventListener('mousemove', (e) => {
      const rect = item.getBoundingClientRect();
      const xPct = (e.clientX - rect.left) / rect.width - 0.5;
      const yPct = (e.clientY - rect.top) / rect.height - 0.5;
      img.style.transform = `scale(1) translate(${xPct * 12}px, ${yPct * 8}px)`;
    });

    item.addEventListener('mouseleave', () => {
      img.style.transform = 'scale(1.05)';
      img.style.transition = 'transform 0.8s cubic-bezier(0.16,1,0.3,1)';
    });

    item.addEventListener('mouseenter', () => {
      img.style.transition = 'transform 0.15s ease, filter 0.4s';
    });
  });

  /* ---- Smooth anchor scroll ---- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ---- Hero title character split animation ---- */
  function splitAndAnimate(selector) {
    const el = document.querySelector(selector);
    if (!el) return;
    const rows = el.querySelectorAll('.hero-title-row');
    rows.forEach((row, rIdx) => {
      const text = row.innerHTML;
      // preserve <em> tags while splitting
      const fragment = document.createDocumentFragment();
      const parser = new DOMParser();
      const doc = parser.parseFromString(`<span>${text}</span>`, 'text/html');
      const span = doc.body.firstChild;
      row.innerHTML = '';
      row.style.overflow = 'hidden';
      const wrapper = document.createElement('span');
      wrapper.style.display = 'inline-block';
      wrapper.style.animationDelay = `${2.4 + rIdx * 0.12}s`;
      wrapper.classList.add('title-row-anim');
      wrapper.innerHTML = span.innerHTML;
      row.appendChild(wrapper);
    });
  }

  const style = document.createElement('style');
  style.textContent = `
    .title-row-anim {
      display: block;
      transform: translateY(100%);
      animation: rowSlideUp 0.9s cubic-bezier(0.16,1,0.3,1) forwards;
    }
    @keyframes rowSlideUp {
      to { transform: translateY(0); }
    }
  `;
  document.head.appendChild(style);

  splitAndAnimate('.hero-title');

  /* ---- Marquee pause on hover ---- */
  const marquees = document.querySelectorAll('.hero-marquee, .marquee-content');
  marquees.forEach((m) => {
    m.addEventListener('mouseenter', () => {
      m.style.animationPlayState = 'paused';
    });
    m.addEventListener('mouseleave', () => {
      m.style.animationPlayState = 'running';
    });
  });

  /* ---- Stats count-up on visible ---- */
  function animateCounter(el, end) {
    const duration = 1800;
    const step = 16;
    const increment = (end / duration) * step;
    let current = 0;
    const suffix = el.textContent.replace(/[0-9]/g, '').trim();
    const timer = setInterval(() => {
      current = Math.min(current + increment, end);
      el.textContent = Math.floor(current) + suffix;
      if (current >= end) clearInterval(timer);
    }, step);
  }

  const statNums = document.querySelectorAll('.stat-num');
  const statObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const text = entry.target.textContent;
          const num = parseInt(text);
          const suffix = text.replace(/[0-9]/g, '');
          if (!isNaN(num)) {
            entry.target.textContent = '0' + suffix;
            animateCounter(entry.target, num);
          }
          statObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNums.forEach((el) => statObserver.observe(el));

})();
