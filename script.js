const header = document.querySelector('[data-header]');
const menuButton = document.querySelector('[data-menu-toggle]');
const nav = document.querySelector('[data-nav]');
const revealItems = document.querySelectorAll('.reveal');
const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];
const sections = [...document.querySelectorAll('main section[id]')];
const timeline = document.querySelector('[data-timeline]');
const timelineProgress = document.querySelector('[data-timeline-progress]');
const timelineEvents = [...document.querySelectorAll('.timeline-event')];
const mapPieces = [...document.querySelectorAll('.map-piece')];
const mapLightbox = document.querySelector('[data-map-lightbox]');
const mapLightboxImage = document.querySelector('[data-map-lightbox-image]');
const mapLightboxTitle = document.querySelector('[data-map-lightbox-title]');
const footprintVideos = [...document.querySelectorAll('[data-footprint-video]')];
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

document.querySelector('[data-year]').textContent = new Date().getFullYear();

const updateHeader = () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
};

const closeMenu = () => {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.querySelector('.sr-only').textContent = '打开导航';
  nav.classList.remove('open');
  header.classList.remove('menu-active');
  document.body.classList.remove('menu-open');
};

menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  menuButton.querySelector('.sr-only').textContent = open ? '打开导航' : '关闭导航';
  nav.classList.toggle('open', !open);
  header.classList.toggle('menu-active', !open);
  document.body.classList.toggle('menu-open', !open);
});

navLinks.forEach((link) => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) closeMenu();
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 980 && nav.classList.contains('open')) closeMenu();
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach((item) => revealObserver.observe(item));

const sectionObserver = new IntersectionObserver((entries) => {
  const visible = entries
    .filter((entry) => entry.isIntersecting)
    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (!visible) return;
  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${visible.target.id}`);
  });
}, { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.25, 0.6] });

sections.forEach((section) => sectionObserver.observe(section));

const eventObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => entry.target.classList.toggle('is-active', entry.isIntersecting));
}, { rootMargin: '-38% 0px -48% 0px', threshold: 0 });

timelineEvents.forEach((event) => eventObserver.observe(event));

let activeMapPiece = null;

const closeMapLightbox = () => {
  if (!mapLightbox?.classList.contains('is-open')) return;
  mapLightbox.classList.remove('is-open');
  mapLightbox.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('lightbox-open');
  window.setTimeout(() => {
    mapLightboxImage.removeAttribute('src');
    activeMapPiece?.focus({ preventScroll: true });
    activeMapPiece = null;
  }, 620);
};

const openMapLightbox = (piece) => {
  const image = piece.querySelector('img');
  const title = piece.querySelector('figcaption')?.textContent.replace(/^\d+\s*/, '').trim() || image.alt;
  activeMapPiece = piece;
  mapLightboxImage.src = image.currentSrc || image.src;
  mapLightboxImage.alt = image.alt;
  mapLightboxTitle.textContent = title;
  mapLightbox.setAttribute('aria-hidden', 'false');
  document.body.classList.add('lightbox-open');
  requestAnimationFrame(() => mapLightbox.classList.add('is-open'));
};

mapPieces.forEach((piece) => {
  piece.tabIndex = 0;
  piece.setAttribute('role', 'button');
  piece.setAttribute('aria-label', `放大查看${piece.querySelector('img').alt}`);
  piece.addEventListener('click', () => openMapLightbox(piece));
  piece.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openMapLightbox(piece);
    }
  });
});

mapLightbox?.addEventListener('click', closeMapLightbox);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMapLightbox();
});

const footprintObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const video = entry.target;
    const card = video.closest('.motion-card');
    if (entry.isIntersecting && !prefersReducedMotion.matches && !document.hidden) {
      video.play().then(() => card.classList.add('is-playing')).catch(() => card.classList.remove('is-playing'));
    } else {
      video.pause();
      card.classList.remove('is-playing');
    }
  });
}, { threshold: 0.58 });

footprintVideos.forEach((video) => footprintObserver.observe(video));

const retryableImages = [...document.images].filter((image) => !image.matches('[data-map-lightbox-image]'));
const retryImage = (image) => {
  const retryCount = Number(image.dataset.retryCount || 0);
  if (retryCount >= 2 || !image.getAttribute('src')) return;
  image.dataset.retryCount = String(retryCount + 1);
  window.setTimeout(() => {
    const retryUrl = new URL(image.currentSrc || image.src, window.location.href);
    retryUrl.searchParams.set('retry', String(retryCount + 1));
    image.src = retryUrl.href;
  }, 500 * (retryCount + 1));
};
retryableImages.forEach((image) => {
  image.addEventListener('error', () => retryImage(image));
  if (image.complete && !image.naturalWidth) retryImage(image);
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    footprintVideos.forEach((video) => {
      video.pause();
      video.closest('.motion-card').classList.remove('is-playing');
    });
  }
});

let ticking = false;
const updateTimeline = () => {
  if (!timeline || !timelineProgress) return;
  const rect = timeline.getBoundingClientRect();
  const start = window.innerHeight * 0.58;
  const distance = Math.max(rect.height - window.innerHeight * 0.24, 1);
  const progress = Math.min(1, Math.max(0, (start - rect.top) / distance));
  timelineProgress.style.transform = `scaleY(${progress})`;
};

const updateMapGallery = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  mapPieces.forEach((piece, index) => {
    const rect = piece.getBoundingClientRect();
    if (rect.bottom < -100 || rect.top > window.innerHeight + 100) return;
    const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
    const direction = index % 2 === 0 ? -1 : 1;
    piece.style.setProperty('--map-shift', `${Math.max(-18, Math.min(18, offset * 22 * direction))}px`);
  });
};

const updatePage = () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    updateHeader();
    updateTimeline();
    updateMapGallery();
    ticking = false;
  });
};

window.addEventListener('scroll', updatePage, { passive: true });
window.addEventListener('resize', updatePage, { passive: true });
updateHeader();
updateTimeline();
updateMapGallery();
