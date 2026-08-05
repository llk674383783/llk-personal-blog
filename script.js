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
const storybook = document.querySelector('[data-storybook]');
const storyCover = document.querySelector('[data-story-cover]');
const storyCoverPlaceholder = document.querySelector('[data-story-cover-placeholder]');
const storyOpen = document.querySelector('[data-story-open]');
const storyReader = document.querySelector('[data-story-reader]');
const storyClose = document.querySelector('[data-story-close]');
const storyLoading = document.querySelector('[data-story-loading]');
const storyProgress = document.querySelector('[data-story-progress]');
const storyLoaded = document.querySelector('[data-story-loaded]');
const storyRetry = document.querySelector('[data-story-retry]');
const storyBook = document.querySelector('[data-story-book]');
const storySpread = document.querySelector('[data-story-spread]');
const storyPrev = document.querySelector('[data-story-prev]');
const storyNext = document.querySelector('[data-story-next]');
const storyLabel = document.querySelector('[data-story-label]');
const storyCount = document.querySelector('[data-story-count]');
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

const storyTotal = 41;
const storyBase = storybook?.dataset.storyBase || 'assets/storybook';
const storySources = Array.from({ length: storyTotal }, (_, index) => `${storyBase}/${index === 0 ? '00-cover' : `${String(index).padStart(2, '0')}-page`}.png`);
const storySpreads = [{ pages: [0], label: '封面' }];
for (let page = 1; page < storyTotal; page += 2) {
  storySpreads.push({ pages: [page, page + 1].filter((item) => item < storyTotal), label: `${page}–${Math.min(page + 1, storyTotal - 1)} 页` });
}
const storyMobileSpreads = Array.from({ length: storyTotal }, (_, page) => ({ pages: [page], label: page === 0 ? '封面' : `第 ${page} 页` }));
const storyMobileQuery = window.matchMedia('(max-width: 620px)');
const getStorySpreads = () => storyMobileQuery.matches ? storyMobileSpreads : storySpreads;

let storyImages = [];
let storyReady = false;
let storyLoadingPromise = null;
let storySpreadIndex = 0;
let storyAnimating = false;

const loadDeferredCover = () => {
  if (!storyCover || storyCover.getAttribute('src')) return;
  storyCover.loading = 'lazy';
  storyCover.fetchPriority = 'low';
  storyCover.addEventListener('load', () => {
    storyCover.classList.add('is-loaded');
    storyCoverPlaceholder?.setAttribute('hidden', '');
  }, { once: true });
  storyCover.src = storySources[0];
};

window.addEventListener('load', () => {
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(loadDeferredCover, { timeout: 2500 });
  } else {
    window.setTimeout(loadDeferredCover, 900);
  }
}, { once: true });

const fetchStoryImage = (index, attempt = 0) => new Promise((resolve, reject) => {
  const image = new Image();
  image.decoding = 'async';
  image.onload = () => {
    const finish = () => resolve(image.currentSrc || image.src);
    if (typeof image.decode === 'function') image.decode().then(finish, finish);
    else finish();
  };
  image.onerror = () => {
    if (attempt < 2) {
      window.setTimeout(() => {
        fetchStoryImage(index, attempt + 1).then(resolve, reject);
      }, 450 * (attempt + 1));
    } else {
      reject(new Error(`无法加载第 ${index} 张绘本图片`));
    }
  };
  const url = new URL(storySources[index], window.location.href);
  if (attempt) url.searchParams.set('retry', String(attempt));
  image.src = url.href;
});

const updateStoryProgress = (count) => {
  const ratio = count / storyTotal;
  storyLoaded.textContent = String(count);
  storyProgress.setAttribute('aria-valuenow', String(count));
  storyProgress.querySelector('i').style.transform = `scaleX(${ratio})`;
};

const preloadStory = () => {
  if (storyReady) return Promise.resolve();
  if (storyLoadingPromise) return storyLoadingPromise;
  storyRetry.hidden = true;
  updateStoryProgress(0);
  storyImages = new Array(storyTotal);
  let cursor = 0;
  let completed = 0;
  const worker = async () => {
    while (cursor < storyTotal) {
      const index = cursor++;
      storyImages[index] = await fetchStoryImage(index);
      completed += 1;
      updateStoryProgress(completed);
    }
  };
  storyLoadingPromise = Promise.all(Array.from({ length: 6 }, worker))
    .then(() => { storyReady = true; })
    .finally(() => { storyLoadingPromise = null; });
  return storyLoadingPromise;
};

const createStoryPage = (pageIndex, className = 'storybook-page') => {
  if (pageIndex === null || pageIndex === undefined) {
    const blank = document.createElement('div');
    blank.className = `${className} storybook-page-blank`;
    blank.setAttribute('aria-hidden', 'true');
    return blank;
  }
  const image = document.createElement('img');
  image.className = className;
  image.src = storyImages[pageIndex];
  image.alt = pageIndex === 0 ? '《摘果子》封面' : `《摘果子》第 ${pageIndex} 页`;
  return image;
};

const renderStoryPages = (pages, isCover = false) => {
  storySpread.replaceChildren();
  storySpread.classList.toggle('is-cover', isCover);
  const baseLayer = document.createElement('div');
  baseLayer.className = 'storybook-base-layer';
  pages.forEach((pageIndex) => baseLayer.appendChild(createStoryPage(pageIndex)));
  storySpread.appendChild(baseLayer);
};

const renderStorySpread = () => {
  const spreads = getStorySpreads();
  const spread = spreads[storySpreadIndex];
  storySpread.classList.remove('opening-cover', 'closing-cover', 'is-turning');
  renderStoryPages(spread.pages, spread.pages[0] === 0);
  storyLabel.textContent = spread.label;
  storyCount.textContent = `${String(storySpreadIndex + 1).padStart(2, '0')} / ${String(spreads.length).padStart(2, '0')}`;
  storyPrev.disabled = storySpreadIndex === 0;
  storyNext.disabled = storySpreadIndex === spreads.length - 1;
};

const turnStoryPage = (direction) => {
  if (!storyReady || storyAnimating) return;
  const spreads = getStorySpreads();
  const nextIndex = storySpreadIndex + direction;
  if (nextIndex < 0 || nextIndex >= spreads.length) return;
  if (prefersReducedMotion.matches) {
    storySpreadIndex = nextIndex;
    renderStorySpread();
    return;
  }
  storyAnimating = true;
  const current = spreads[storySpreadIndex];
  const target = spreads[nextIndex];
  const forward = direction > 0;
  if (storyMobileQuery.matches) {
    storyAnimating = true;
    renderStoryPages(target.pages, target.pages[0] === 0);
    storySpread.classList.add('is-turning');
    const leaf = document.createElement('div');
    leaf.className = `storybook-turn-leaf ${forward ? 'turn-next' : 'turn-prev'}`;
    leaf.append(
      createStoryPage(current.pages[0], 'storybook-leaf-face storybook-leaf-front'),
      createStoryPage(target.pages[0], 'storybook-leaf-face storybook-leaf-back')
    );
    storySpread.appendChild(leaf);
    const finishMobileTurn = () => {
      if (!storyAnimating) return;
      storySpreadIndex = nextIndex;
      storyAnimating = false;
      renderStorySpread();
    };
    leaf.addEventListener('animationend', finishMobileTurn, { once: true });
    window.setTimeout(finishMobileTurn, 840);
    return;
  }
  const openingCover = forward && current.pages.length === 1;
  const closingCover = !forward && target.pages.length === 1;
  const frontPage = forward ? current.pages[current.pages.length - 1] : current.pages[0];
  const backPage = forward ? target.pages[0] : target.pages[target.pages.length - 1];
  const intermediatePages = forward
    ? [current.pages.length > 1 ? current.pages[0] : null, target.pages[1]]
    : [target.pages.length > 1 ? target.pages[0] : null, current.pages[current.pages.length - 1]];

  renderStoryPages(intermediatePages);
  storySpread.classList.add('is-turning');
  if (openingCover) storySpread.classList.add('opening-cover');
  if (closingCover) storySpread.classList.add('closing-cover');
  const leaf = document.createElement('div');
  leaf.className = `storybook-turn-leaf ${forward ? 'turn-next' : 'turn-prev'}${openingCover ? ' open-cover' : ''}${closingCover ? ' close-cover' : ''}`;
  leaf.append(
    createStoryPage(frontPage, 'storybook-leaf-face storybook-leaf-front'),
    createStoryPage(backPage, 'storybook-leaf-face storybook-leaf-back')
  );
  storySpread.appendChild(leaf);

  const finishTurn = () => {
    if (!storyAnimating) return;
    storySpreadIndex = nextIndex;
    storySpread.classList.remove('is-turning');
    renderStorySpread();
    storyAnimating = false;
  };
  leaf.addEventListener('animationend', finishTurn, { once: true });
  window.setTimeout(finishTurn, openingCover || closingCover ? 900 : 840);
};

const showStoryBook = () => {
  storySpreadIndex = 0;
  renderStorySpread();
  storyLoading.hidden = true;
  storyBook.hidden = false;
  storyClose.focus({ preventScroll: true });
};

const openStoryReader = () => {
  storyReader.setAttribute('aria-hidden', 'false');
  document.body.classList.add('storybook-open');
  footprintVideos.forEach((video) => video.pause());
  requestAnimationFrame(() => storyReader.classList.add('is-open'));
  if (storyReady) {
    showStoryBook();
    return;
  }
  storyBook.hidden = true;
  storyLoading.hidden = false;
  preloadStory().then(showStoryBook).catch(() => {
    storyRetry.hidden = false;
    storyLoading.querySelector('strong').textContent = '部分图片加载失败';
  });
};

const closeStoryReader = () => {
  storyReader.classList.remove('is-open');
  storyReader.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('storybook-open');
  window.setTimeout(() => storyOpen?.focus({ preventScroll: true }), 460);
};

storyOpen?.addEventListener('click', openStoryReader);
storyClose?.addEventListener('click', closeStoryReader);
storyRetry?.addEventListener('click', () => {
  storyLoading.querySelector('strong').textContent = '正在加载绘本图片';
  preloadStory().then(showStoryBook).catch(() => { storyRetry.hidden = false; });
});
storyPrev?.addEventListener('click', () => turnStoryPage(-1));
storyNext?.addEventListener('click', () => turnStoryPage(1));
storySpread?.addEventListener('click', (event) => {
  const rect = storySpread.getBoundingClientRect();
  turnStoryPage(event.clientX < rect.left + rect.width / 2 ? -1 : 1);
});
storyMobileQuery.addEventListener('change', () => {
  if (!storyReady) return;
  storySpreadIndex = 0;
  renderStorySpread();
});
document.addEventListener('keydown', (event) => {
  if (!storyReader?.classList.contains('is-open')) return;
  if (event.key === 'Escape') closeStoryReader();
  if (event.key === 'ArrowLeft') turnStoryPage(-1);
  if (event.key === 'ArrowRight') turnStoryPage(1);
});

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
