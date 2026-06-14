
  // Scroll animations
  const observerOptions = { threshold: 0.1 };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  document.querySelectorAll('.step-card, .feature-card, .kpi-card, .business-card, .social-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity .5s ease, transform .5s ease';
    observer.observe(el);
  });

  // ── CARRUSEL PANTALLAS ──
  const carousel = document.getElementById('screensCarousel');
  const dotsContainer = document.getElementById('carouselDots');
  const btnLeft = document.getElementById('scrollLeft');
  const btnRight = document.getElementById('scrollRight');
  const swipeHint = document.getElementById('swipeHint');

  if (carousel) {
    const slides = carousel.querySelectorAll('.screen-slide');
    const total = slides.length;

    // Crear dots
    slides.forEach((_, i) => {
      const dot = document.createElement('div');
      dot.style.cssText = `width:8px;height:8px;border-radius:50%;cursor:pointer;transition:all .3s;background:${i===0?'#3B82F6':'rgba(255,255,255,.25)'};${i===0?'width:24px;':''}`;
      dot.addEventListener('click', () => {
        carousel.scrollTo({ left: slides[i].offsetLeft - 24, behavior: 'smooth' });
      });
      dotsContainer.appendChild(dot);
    });

    function updateUI() {
      const scrollLeft = carousel.scrollLeft;
      const maxScroll = carousel.scrollWidth - carousel.clientWidth;
      const slideWidth = slides[0].offsetWidth + 24;
      const activeIdx = Math.round(scrollLeft / slideWidth);

      // Actualizar dots
      dotsContainer.querySelectorAll('div').forEach((dot, i) => {
        dot.style.background = i === activeIdx ? '#3B82F6' : 'rgba(255,255,255,.25)';
        dot.style.width = i === activeIdx ? '24px' : '8px';
      });

      // Flechas: opacidad según posición
      btnLeft.style.opacity = scrollLeft <= 10 ? '0.3' : '1';
      btnLeft.style.pointerEvents = scrollLeft <= 10 ? 'none' : 'auto';
      btnRight.style.opacity = scrollLeft >= maxScroll - 10 ? '0.3' : '1';
      btnRight.style.pointerEvents = scrollLeft >= maxScroll - 10 ? 'none' : 'auto';

      // Ocultar hint tras primer scroll
      if (scrollLeft > 20) swipeHint.style.opacity = '0';
    }

    carousel.addEventListener('scroll', updateUI);
    updateUI();

    // Touch swipe en móvil
    let startX = 0;
    carousel.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, {passive:true});
    carousel.addEventListener('touchend', e => {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) carousel.scrollBy({ left: diff > 0 ? 260 : -260, behavior: 'smooth' });
    }, {passive:true});
  }

  // Nav active state
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 80;
      if (window.scrollY >= sectionTop) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.style.color = link.getAttribute('href') === `#${current}` ? 'white' : '';
    });
  });
