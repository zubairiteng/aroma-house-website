/**
 * AROMA HOUSE - Core Interactive Controller
 * Lightweight Vanilla JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initSizeSelectors();
  initFullscreenHeroSlideshow();
  init3DBottleTilt();
});

/**
 * Mobile Navigation Drawer Toggle
 */
function initMobileNav() {
  const toggleBtn = document.querySelector('.mobile-nav-toggle');
  const drawer = document.querySelector('.mobile-nav-drawer');

  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', String(!isExpanded));
    drawer.classList.toggle('open');
    document.body.style.overflow = !isExpanded ? 'hidden' : '';
  });

  drawer.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      toggleBtn.setAttribute('aria-expanded', 'false');
      drawer.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      toggleBtn.setAttribute('aria-expanded', 'false');
      drawer.classList.remove('open');
      document.body.style.overflow = '';
      toggleBtn.focus();
    }
  });
}

/**
 * Product Format (Attar / Perfume) & Size Selector Controller
 */
function initSizeSelectors() {
  const cards = document.querySelectorAll('.fragrance-card, .product-card');

  cards.forEach(card => {
    const formatButtons = card.querySelectorAll('.format-toggle-btn');
    const sizeButtons = card.querySelectorAll('.size-pill-btn, .size-btn');
    const priceDisplay = card.querySelector('.price-amount-highlight, .price-display-value');
    const selectedSizeLabel = card.querySelector('.current-size-label');
    const selectedFormatLabel = card.querySelector('.current-format-label');

    if (!sizeButtons.length || !priceDisplay) return;

    function getActiveFormat() {
      const activeFmt = card.querySelector('.format-toggle-btn.active');
      return activeFmt ? activeFmt.getAttribute('data-format') : 'attar';
    }

    function updateActiveSizeButton(btn) {
      const format = getActiveFormat();
      const targetSize = format === 'perfume'
        ? (btn.getAttribute('data-perfume-size') || btn.getAttribute('data-size'))
        : (btn.getAttribute('data-attar-size') || btn.getAttribute('data-size'));
      const targetPrice = format === 'perfume'
        ? (btn.getAttribute('data-perfume-price') || btn.getAttribute('data-price'))
        : (btn.getAttribute('data-attar-price') || btn.getAttribute('data-price'));

      sizeButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      if (targetPrice) priceDisplay.textContent = targetPrice;
      if (selectedSizeLabel && targetSize) selectedSizeLabel.textContent = targetSize;
      if (selectedFormatLabel) {
        selectedFormatLabel.textContent = format === 'perfume' ? 'Perfume' : 'Attar';
      }

      // Sync Order Now link with selected format & size
      const orderLink = card.querySelector('.order-now-link');
      if (orderLink) {
        const pid = orderLink.getAttribute('data-product');
        orderLink.setAttribute('href', `./order.html?product=${pid}&format=${format}&size=${encodeURIComponent(targetSize)}`);
      }
    }

    if (formatButtons.length) {
      formatButtons.forEach(fBtn => {
        fBtn.addEventListener('click', () => {
          const format = fBtn.getAttribute('data-format');
          formatButtons.forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-pressed', 'false');
          });
          fBtn.classList.add('active');
          fBtn.setAttribute('aria-pressed', 'true');

          // Swap card bottle image between Attar and Perfume when available
          const cardImg = card.querySelector('.fragrance-card-media img');
          if (cardImg) {
            const nextImg = format === 'perfume'
              ? cardImg.getAttribute('data-perfume-img')
              : cardImg.getAttribute('data-attar-img');
            if (nextImg) cardImg.setAttribute('src', nextImg);
          }

          // Update size button labels for Attar (3/6/12 ml) vs Perfume (3/5/10 ml)
          sizeButtons.forEach(sBtn => {
            const label = format === 'perfume'
              ? sBtn.getAttribute('data-perfume-size')
              : sBtn.getAttribute('data-attar-size');
            if (label) sBtn.textContent = label;
          });

          const currentActiveSize = card.querySelector('.size-pill-btn.active, .size-btn.active') || sizeButtons[0];
          if (currentActiveSize) updateActiveSizeButton(currentActiveSize);
        });
      });
    }

    sizeButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        updateActiveSizeButton(btn);
      });
    });
  });
}

/**
 * 3D Hero Bottle Showcase Controller
 * Cycles smoothly through all 10 real AROMA HOUSE bottles with 3D entrance
 */
function initFullscreenHeroSlideshow() {
  const slides = document.querySelectorAll('.hero-3d-pair, .hero-3d-bottle, .hero-bg-slide');
  const pills = document.querySelectorAll('.slide-pill-trigger');
  const titleDisplay = document.getElementById('hero-active-title');
  const priceDisplay = document.getElementById('hero-active-price');
  const heroSection = document.querySelector('.hero-fullscreen-section');

  if (!slides.length) return;

  let currentIdx = 0;
  let slideTimer = null;
  const slideInterval = 3500; // 3.5 seconds per bottle

  function goToSlide(targetIdx) {
    if (targetIdx < 0 || targetIdx >= slides.length) return;
    currentIdx = targetIdx;

    slides.forEach((slide, idx) => {
      slide.classList.toggle('active', idx === currentIdx);
    });

    pills.forEach((pill, idx) => {
      const isCurrent = idx === currentIdx;
      pill.classList.toggle('active', isCurrent);
      pill.setAttribute('aria-selected', String(isCurrent));
    });

    const activeSlide = slides[currentIdx];
    const activePill = pills[currentIdx];
    const name = (activeSlide && activeSlide.getAttribute('data-name')) || (activePill && activePill.getAttribute('data-name'));
    const price = (activeSlide && activeSlide.getAttribute('data-price')) || (activePill && activePill.getAttribute('data-price'));
    if (titleDisplay && name) titleDisplay.textContent = name;
    if (priceDisplay && price) priceDisplay.textContent = price;
  }

  function startTimer() {
    stopTimer();
    slideTimer = setInterval(() => {
      const nextIdx = (currentIdx + 1) % slides.length;
      goToSlide(nextIdx);
    }, slideInterval);
  }

  function stopTimer() {
    if (slideTimer) {
      clearInterval(slideTimer);
      slideTimer = null;
    }
  }

  pills.forEach((pill, idx) => {
    pill.addEventListener('click', () => {
      goToSlide(idx);
      startTimer();
    });
  });

  if (heroSection) {
    heroSection.addEventListener('mouseenter', stopTimer);
    heroSection.addEventListener('mouseleave', startTimer);
  }

  startTimer();
}

/**
 * Interactive 3D Perspective Tilt for Product Bottle Cards
 */
function init3DBottleTilt() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const mediaFrames = document.querySelectorAll('.fragrance-card-media');

  mediaFrames.forEach(frame => {
    const img = frame.querySelector('img');
    if (!img) return;

    frame.addEventListener('mousemove', (e) => {
      const rect = frame.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const ry = (x - 0.5) * 14;
      const rx = (0.5 - y) * 14;

      img.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
      img.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
      img.style.setProperty('--sc', '1.05');
      frame.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
      frame.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
    });

    frame.addEventListener('mouseleave', () => {
      img.style.setProperty('--rx', '0deg');
      img.style.setProperty('--ry', '0deg');
      img.style.setProperty('--sc', '1');
    });
  });
}
