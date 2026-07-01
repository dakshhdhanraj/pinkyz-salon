/**
 * Pinky'z Salon — Premium 3D Scroll & Interactive Effects
 * ========================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // ===== LOADING SCREEN =====
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
      // Trigger hero image zoom
      const heroImg = document.getElementById('heroBgImg');
      if (heroImg) heroImg.style.transform = 'scale(1)';
    }, 2200);
  });

  // ===== CURSOR GLOW EFFECT =====
  const cursorGlow = document.getElementById('cursorGlow');
  let mouseX = 0, mouseY = 0;
  let glowX = 0, glowY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateCursorGlow() {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    cursorGlow.style.left = glowX + 'px';
    cursorGlow.style.top = glowY + 'px';
    requestAnimationFrame(animateCursorGlow);
  }
  animateCursorGlow();

  // Hide cursor glow on mobile
  if (window.matchMedia('(max-width: 768px)').matches) {
    cursorGlow.style.display = 'none';
  }

  // ===== FLOATING PARTICLES =====
  const particlesContainer = document.getElementById('particles');
  const particleCount = 30;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.width = (Math.random() * 4 + 2) + 'px';
    particle.style.height = particle.style.width;
    particle.style.animationDelay = (Math.random() * 8) + 's';
    particle.style.animationDuration = (Math.random() * 6 + 6) + 's';
    particle.style.opacity = Math.random() * 0.5 + 0.1;

    // Randomize colors between pink shades and gold
    const colors = [
      'rgba(244, 114, 182, 0.8)',
      'rgba(236, 72, 153, 0.6)',
      'rgba(219, 39, 119, 0.5)',
      'rgba(212, 175, 55, 0.5)',
      'rgba(183, 110, 121, 0.6)',
    ];
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];
    particle.style.boxShadow = `0 0 ${Math.random() * 10 + 5}px ${particle.style.background}`;
    particlesContainer.appendChild(particle);
  }

  // ===== NAVBAR SCROLL EFFECT =====
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  function handleNavScroll() {
    const scrollY = window.scrollY;
    if (scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = scrollY;
  }

  // ===== MOBILE MENU =====
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // ===== 3D PARALLAX SCROLL EFFECT =====
  const parallaxLayers = document.querySelectorAll('.parallax-layer');

  function handleParallax() {
    const scrollY = window.scrollY;

    parallaxLayers.forEach(layer => {
      const speed = parseFloat(layer.dataset.speed) || 0;
      const yPos = scrollY * speed;
      const zPos = scrollY * speed * 0.3;
      layer.style.transform = `translate3d(0, ${yPos}px, ${zPos}px)`;
    });
  }

  // ===== 3D SERVICE CARD TILT ON MOUSE =====
  const serviceCards = document.querySelectorAll('.service-card');

  serviceCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / centerY * -8;
      const rotateY = (x - centerX) / centerX * 8;

      card.style.setProperty('--mouse-x', (x / rect.width * 100) + '%');
      card.style.setProperty('--mouse-y', (y / rect.height * 100) + '%');
      card.style.transform = `
        perspective(800px)
        translateY(-10px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateZ(20px)
      `;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ===== 3D TESTIMONIAL & PRICING CARD TILT =====
  const tiltCards = document.querySelectorAll('.testimonial-card, .pricing-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / centerY * -5;
      const rotateY = (x - centerX) / centerX * 5;

      card.style.transform = `
        perspective(800px)
        translateY(-8px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateZ(20px)
      `;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      // Re-apply featured scale if applicable
      if (card.classList.contains('featured')) {
        card.style.transform = 'scale(1.05)';
      }
    });
  });

  // ===== SCROLL REVEAL ANIMATIONS =====
  const revealElements = document.querySelectorAll('.reveal, .reveal-3d, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ===== COUNTER ANIMATION =====
  const statNumbers = document.querySelectorAll('.stat-number');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const text = target.textContent;
        const match = text.match(/(\d+)/);
        if (match) {
          const end = parseInt(match[0]);
          const suffix = text.replace(match[0], '');
          animateCounter(target, 0, end, 2000, suffix);
        }
        counterObserver.unobserve(target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => counterObserver.observe(el));

  function animateCounter(element, start, end, duration, suffix) {
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = Math.floor(start + (end - start) * eased);
      element.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }
    requestAnimationFrame(update);
  }

  // ===== 3D SCENE DEPTH ON SCROLL =====
  const sections = document.querySelectorAll('.section');

  function handle3DScroll() {
    const scrollY = window.scrollY;
    const windowHeight = window.innerHeight;

    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      const sectionCenter = rect.top + rect.height / 2;
      const distFromCenter = sectionCenter - windowHeight / 2;
      const maxDist = windowHeight;
      const normalizedDist = Math.max(-1, Math.min(1, distFromCenter / maxDist));

      // Apply 3D depth effect
      const rotateX = normalizedDist * 2;
      const translateZ = Math.abs(normalizedDist) * -20;
      const scale = 1 - Math.abs(normalizedDist) * 0.02;

      section.style.transform = `
        perspective(1200px)
        rotateX(${rotateX}deg)
        translateZ(${translateZ}px)
        scale(${scale})
      `;
      section.style.transformOrigin = 'center center';
    });
  }

  // ===== SMOOTH ANCHOR SCROLLING =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ===== GALLERY PARALLAX ON HOVER =====
  const galleryItems = document.querySelectorAll('.gallery-item');

  galleryItems.forEach(item => {
    item.addEventListener('mousemove', (e) => {
      const rect = item.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      const rotateY = (x - 0.5) * 15;
      const rotateX = (y - 0.5) * -10;

      item.style.transform = `scale(1.05) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(30px)`;
    });

    item.addEventListener('mouseleave', () => {
      item.style.transform = '';
    });
  });

  // ===== OPTIMIZED SCROLL HANDLER =====
  let ticking = false;

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(() => {
        handleNavScroll();
        handleParallax();
        handle3DScroll();
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // Initial call
  handleNavScroll();

  // ===== ABOUT IMAGE 3D TILT =====
  const aboutImage = document.querySelector('.about-image');
  if (aboutImage) {
    aboutImage.addEventListener('mousemove', (e) => {
      const rect = aboutImage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      const rotateY = (x - 0.5) * 15;
      const rotateX = (y - 0.5) * -10;

      aboutImage.style.transform = `perspective(800px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
    });

    aboutImage.addEventListener('mouseleave', () => {
      aboutImage.style.transform = 'perspective(800px) rotateY(-5deg) rotateX(2deg)';
    });
  }

  // ===== MAGNETIC BUTTONS =====
  const buttons = document.querySelectorAll('.btn');

  buttons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      btn.style.transform = `translateY(-3px) translate(${x * 0.15}px, ${y * 0.15}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  // ===== PRELOAD IMAGES =====
  const images = document.querySelectorAll('img');
  let loadedImages = 0;

  images.forEach(img => {
    if (img.complete) {
      loadedImages++;
    } else {
      img.addEventListener('load', () => { loadedImages++; });
      img.addEventListener('error', () => { loadedImages++; });
    }
  });
});
