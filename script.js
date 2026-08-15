const header = document.querySelector('[data-header]');
const menuButton = document.querySelector('[data-menu-toggle]');
const nav = document.querySelector('[data-nav]');
const revealItems = document.querySelectorAll('.reveal');
const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];
const sections = [...document.querySelectorAll('main section[id]')];
const linkedSections = sections.filter((section) => navLinks.some((link) => link.getAttribute('href') === `#${section.id}`));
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

const capabilityData = [
  ['model', '快速建立认知模型', '理解与建模', '面对陌生知识、软件或领域，能迅速抓住核心结构，通过类比迁移已有经验，并形成自己的理解框架。', 17, 16, 138, true],
  ['learning', '模型驱动的自主学习', '理解与建模', '学习不是单纯积累知识，而是为了构建对事物的解释模型；模型建立后能够迁移到新问题。', 38, 9, 122, false],
  ['evidence', '证据链思维', '判断与验证', '不满足于结论本身，会追问结论依据、来源可信度及不同证据之间的关系，尽量以定性与定量结合形成判断。', 61, 14, 138, true],
  ['decompose', '复杂问题拆解', '拆解与推进', '能把模糊、开放、跨学科的问题拆成信息、调查、分析、工具、输出等多个环节。', 82, 22, 134, true],
  ['insight', '需求洞察', '需求与情境', '不只执行别人提出的需求，而是进一步理解需求背后的真实目的、使用场景和信息获取障碍。', 89, 46, 126, true],
  ['solution', '需求转化为解决方案', '行动与实现', '发现需求后能够迅速寻找低成本实现方式，而不是停留在分析层面。', 80, 69, 132, true],
  ['iterate', '快速试错', '行动与实现', '有想法后倾向于先做出可用版本，再根据结果继续调整，而不是长期停留在规划阶段。', 62, 84, 108, false],
  ['advance', '项目推进能力', '拆解与推进', '在缺乏明确标准答案时主动拆解任务、寻找资源并持续推进。', 42, 89, 136, true],
  ['interdisciplinary', '跨学科整合', '整合与迁移', '能把地理信息、历史、文化、技术、研究方法等不同知识放进同一问题中综合使用。', 20, 82, 132, true],
  ['workflow', '信息整合与工作流优化', '整合与迁移', '能把零散信息、工具、任务整合为清晰流程，并主动减少重复劳动。', 8, 62, 142, false],
  ['context', '情境感知', '需求与情境', '能观察对方未明确提出的需求，在合适时机主动提供支持。', 12, 41, 108, false],
  ['validity', '内容有效性', '判断与验证', '不把“完成任务”视为最终目标，更在意成果是否真正解决问题、是否经得起验证。', 35, 60, 122, true],
  ['judgment', '自主判断', '判断与验证', '不盲从既有规则或权威，会主动判断一件事情是否合理、有效。', 49, 33, 108, false],
  ['redirect', '方向修正能力', '校正与反馈', '发现原方向不适合时能够快速放弃沉没成本，重新建立方向。', 64, 52, 118, false],
  ['explore', '开放探索', '理解与建模', '对新领域、新工具、新经历具有较高主动探索倾向。', 31, 35, 106, false],
  ['flow', '心流能力', '投入与推进', '对真正感兴趣的问题能够持续投入，直到理解或做出自己认可的结果。', 49, 72, 104, false],
  ['reflection', '批判性反思', '校正与反馈', '完成项目后会反过来审视项目本身的合理性，而不是只关注成果包装。', 48, 51, 116, false]
];

const capabilityEdges = [
  ['model','learning'],['model','explore'],['model','decompose'],['model','interdisciplinary'],
  ['learning','flow'],['learning','evidence'],['explore','interdisciplinary'],
  ['evidence','judgment'],['evidence','reflection'],['evidence','validity'],['evidence','interdisciplinary'],
  ['judgment','validity'],['judgment','redirect'],['reflection','validity'],['reflection','redirect'],
  ['decompose','solution'],['decompose','workflow'],['decompose','advance'],['decompose','interdisciplinary'],
  ['insight','context'],['insight','solution'],['insight','workflow'],
  ['solution','iterate'],['solution','advance'],['iterate','redirect'],['iterate','advance'],
  ['advance','workflow'],['advance','flow'],['advance','validity'],['advance','interdisciplinary'],
  ['workflow','interdisciplinary'],['context','workflow'],['redirect','validity']
];

const capabilityPalette = [
  ['#eef4c7','#9baa68','#fbfce9'],['#e5f2cf','#88a16d','#f7fbea'],['#f3edc8','#aa9862','#fffbea'],
  ['#dff0dc','#71977b','#f3fbf4'],['#e6efc4','#91a362','#f8fbe7'],['#f0e8c6','#a08e5e','#fdf9e9']
];

const positionCapabilityDetail = (graph, node) => {
  const detail = graph.querySelector('[data-capability-detail]');
  if (!detail) return;
  const position = graph._capabilityPositions?.get(node.dataset.node) || { x: Number(node.dataset.x) * 10, y: Number(node.dataset.y) * 8.2 };
  if (!graph._capabilityDetailMetrics || graph._capabilityDetailMetrics.node !== node) {
    graph._capabilityDetailMetrics = {
      node,
      graphWidth: graph.clientWidth,
      graphHeight: graph.clientHeight,
      nodeRadius: node.offsetWidth / 2,
      detailWidth: detail.offsetWidth || Math.min(370, graph.clientWidth * .36),
      detailHeight: detail.offsetHeight || 170
    };
  }
  const { graphWidth, graphHeight, nodeRadius, detailWidth, detailHeight } = graph._capabilityDetailMetrics;
  const x = position.x / 1000 * graphWidth;
  const y = position.y / 820 * graphHeight;
  const opensRight = x + nodeRadius + 22 + detailWidth < graphWidth - 18;
  detail.style.left = `${opensRight ? x + nodeRadius + 18 : x - nodeRadius - 18}px`;
  detail.style.top = `${Math.max(detailHeight / 2 + 16, Math.min(graphHeight - detailHeight / 2 - 16, y))}px`;
  detail.style.setProperty('--detail-shift-x', opensRight ? '0' : '-100%');
  detail.style.setProperty('--detail-origin', opensRight ? 'left' : 'right');
};

document.querySelectorAll('[data-capability-graph-host]').forEach((host) => {
  const graph = document.createElement('div');
  graph.className = 'capability-graph';
  graph.dataset.capabilityGraph = '';
  graph.innerHTML = `
    <svg class="capability-links" viewBox="0 0 1000 820" preserveAspectRatio="none" aria-hidden="true"><g class="link-web"></g><g class="pulse-web"></g></svg>
    <span class="network-note network-note-a mono">RELATION / TRANSFER</span><span class="network-note network-note-b mono">EVIDENCE / ACTION</span>
    <aside class="capability-detail" data-capability-detail aria-live="polite" aria-hidden="true"><span class="mono" data-capability-cluster></span><strong data-capability-title></strong><p data-capability-description></p><button type="button" data-capability-close aria-label="关闭能力说明">×</button></aside>`;
  const lineWeb = graph.querySelector('.link-web');
  const pulseWeb = graph.querySelector('.pulse-web');
  capabilityEdges.forEach(([from, to], index) => {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.dataset.from = from; line.dataset.to = to;
    lineWeb.appendChild(line);
    const pulse = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    pulse.classList.add('capability-pulse'); pulse.dataset.from = from; pulse.dataset.to = to;
    pulse.dataset.phase = String(index / capabilityEdges.length);
    pulse.setAttribute('r', index % 4 === 0 ? '3.2' : '2.2');
    pulseWeb.appendChild(pulse);
  });
  capabilityData.forEach(([id, title, cluster, description, x, y, size, hub], index) => {
    const node = document.createElement('button');
    node.type = 'button';
    node.className = `capability-node${hub ? ' is-hub' : ''}`;
    node.dataset.node = id; node.dataset.cluster = cluster; node.dataset.description = description;
    node.dataset.x = x; node.dataset.y = y; node.dataset.phase = String(index * .71);
    node.style.setProperty('--x', x); node.style.setProperty('--y', y); node.style.setProperty('--size', `${size}px`);
    const [nodeBg, nodeLine, nodeActive] = capabilityPalette[index % capabilityPalette.length];
    node.style.setProperty('--node-bg', nodeBg); node.style.setProperty('--node-line', nodeLine); node.style.setProperty('--node-active', nodeActive);
    node.textContent = title;
    node.setAttribute('aria-expanded', 'false');
    graph.appendChild(node);
  });
  const hint = document.createElement('p');
  hint.className = 'capability-hint mono';
  hint.innerHTML = '<span class="desktop-hint">HOVER A NODE / 查看能力说明</span><span class="mobile-hint">拖动 · 双指缩放 · 点击节点</span>';
  const viewport = document.createElement('div');
  viewport.className = 'capability-viewport';
  viewport.dataset.capabilityViewport = '';
  viewport.tabIndex = 0;
  viewport.setAttribute('aria-label', '可拖动的能力脉络图');
  viewport.appendChild(graph);
  const zoomControls = document.createElement('div');
  zoomControls.className = 'capability-zoom-controls';
  zoomControls.innerHTML = '<button type="button" data-capability-zoom="out" aria-label="缩小能力图">−</button><button type="button" data-capability-zoom="in" aria-label="放大能力图">＋</button>';
  viewport.appendChild(zoomControls);
  host.replaceWith(viewport, hint);
});

document.querySelectorAll('[data-capability-viewport]').forEach((viewport) => {
  const graph = viewport.querySelector('[data-capability-graph]');
  const pointers = new Map();
  let panX = 0; let panY = 0; let zoom = .72; let startX = 0; let startY = 0; let originX = 0; let originY = 0;
  let pinchDistance = 0; let pinchZoom = zoom; let pinchContentX = 0; let pinchContentY = 0; let dragging = false; let moved = false;
  const clampPan = () => {
    const minX = Math.min(0, viewport.clientWidth - graph.offsetWidth * zoom);
    const minY = Math.min(0, viewport.clientHeight - graph.offsetHeight * zoom);
    panX = Math.max(minX, Math.min(0, panX));
    panY = Math.max(minY, Math.min(0, panY));
    graph.style.setProperty('--pan-x', `${panX}px`);
    graph.style.setProperty('--pan-y', `${panY}px`);
    graph.style.setProperty('--canvas-scale', String(zoom));
  };
  const zoomAt = (nextZoom, clientX, clientY) => {
    const rect = viewport.getBoundingClientRect();
    const pointX = clientX - rect.left; const pointY = clientY - rect.top;
    const contentX = (pointX - panX) / zoom; const contentY = (pointY - panY) / zoom;
    zoom = Math.max(.5, Math.min(1.55, nextZoom));
    panX = pointX - contentX * zoom; panY = pointY - contentY * zoom; clampPan();
  };
  const centerCanvas = () => {
    if (window.innerWidth > 620) { zoom = 1; panX = 0; panY = 0; clampPan(); return; }
    zoom = .72;
    panX = (viewport.clientWidth - graph.offsetWidth * zoom) / 2;
    panY = (viewport.clientHeight - graph.offsetHeight * zoom) / 2;
    clampPan();
  };
  requestAnimationFrame(centerCanvas);
  viewport.addEventListener('pointerdown', (event) => {
    if (window.innerWidth > 620 || event.button !== 0 || event.target.closest('[data-capability-zoom]')) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    dragging = true; moved = false;
    if (pointers.size === 1) { startX = event.clientX; startY = event.clientY; originX = panX; originY = panY; }
    if (pointers.size === 2) {
      const [a,b] = [...pointers.values()]; const rect = viewport.getBoundingClientRect();
      pinchDistance = Math.hypot(b.x - a.x, b.y - a.y); pinchZoom = zoom;
      const midX = (a.x + b.x) / 2 - rect.left; const midY = (a.y + b.y) / 2 - rect.top;
      pinchContentX = (midX - panX) / zoom; pinchContentY = (midY - panY) / zoom;
    }
    viewport.classList.add('is-dragging'); viewport.setPointerCapture(event.pointerId);
  });
  viewport.addEventListener('pointermove', (event) => {
    if (!dragging || !pointers.has(event.pointerId)) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.size >= 2) {
      const [a,b] = [...pointers.values()]; const rect = viewport.getBoundingClientRect();
      const distance = Math.hypot(b.x - a.x, b.y - a.y); const midX = (a.x + b.x) / 2 - rect.left; const midY = (a.y + b.y) / 2 - rect.top;
      zoom = Math.max(.5, Math.min(1.55, pinchZoom * distance / Math.max(pinchDistance,1)));
      panX = midX - pinchContentX * zoom; panY = midY - pinchContentY * zoom; moved = true; clampPan();
    } else {
      const dx = event.clientX - startX; const dy = event.clientY - startY;
      if (Math.hypot(dx, dy) > 5) moved = true;
      panX = originX + dx; panY = originY + dy; clampPan();
    }
  });
  const endPan = (event) => {
    pointers.delete(event.pointerId);
    if (pointers.size === 1) { const [remaining] = pointers.values(); startX = remaining.x; startY = remaining.y; originX = panX; originY = panY; }
    if (!pointers.size) { dragging = false; viewport.classList.remove('is-dragging'); }
    if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
  };
  viewport.addEventListener('pointerup', endPan);
  viewport.addEventListener('pointercancel', endPan);
  viewport.addEventListener('click', (event) => {
    if (!moved) return;
    event.preventDefault(); event.stopPropagation(); moved = false;
  }, true);
  viewport.addEventListener('wheel', (event) => {
    if (window.innerWidth > 620) return;
    event.preventDefault(); zoomAt(zoom * Math.exp(-event.deltaY * .0015), event.clientX, event.clientY);
  }, { passive: false });
  viewport.querySelectorAll('[data-capability-zoom]').forEach((button) => button.addEventListener('click', () => {
    const direction = button.dataset.capabilityZoom === 'in' ? 1 : -1;
    const rect = viewport.getBoundingClientRect();
    zoomAt(zoom * (direction > 0 ? 1.18 : .85), rect.left + rect.width / 2, rect.top + rect.height / 2);
  }));
  viewport.addEventListener('keydown', (event) => {
    if (window.innerWidth > 620 || !['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'ArrowLeft') panX += 34; if (event.key === 'ArrowRight') panX -= 34;
    if (event.key === 'ArrowUp') panY += 34; if (event.key === 'ArrowDown') panY -= 34;
    clampPan();
  });
  window.addEventListener('resize', centerCanvas, { passive: true });
});

const animateCapabilityGraph = (graph) => {
  if (prefersReducedMotion.matches) return;
  const nodes = [...graph.querySelectorAll('.capability-node')];
  const positions = new Map();
  const lines = [...graph.querySelectorAll('.link-web line')];
  const pulses = [...graph.querySelectorAll('.capability-pulse')];
  let graphVisible = false;
  let previousFrame = 0;
  new IntersectionObserver(([entry]) => { graphVisible = entry.isIntersecting; }, { rootMargin: '180px 0px' }).observe(graph);
  const tick = (time) => {
    if (!document.body.contains(graph)) return;
    if (!graphVisible || document.hidden) { requestAnimationFrame(tick); return; }
    const frameInterval = window.innerWidth <= 620 ? 25 : 0;
    if (time - previousFrame < frameInterval) { requestAnimationFrame(tick); return; }
    previousFrame = time;
    nodes.forEach((node) => {
      const phase = Number(node.dataset.phase);
      const x = Number(node.dataset.x) * 10 + Math.sin(time / 2300 + phase) * 7;
      const y = Number(node.dataset.y) * 8.2 + Math.cos(time / 2700 + phase * 1.3) * 6;
      positions.set(node.dataset.node, { x, y });
      node.style.translate = `${x - Number(node.dataset.x) * 10}px ${y - Number(node.dataset.y) * 8.2}px`;
    });
    lines.forEach((line) => {
      const a = positions.get(line.dataset.from); const b = positions.get(line.dataset.to);
      line.setAttribute('x1', a.x); line.setAttribute('y1', a.y); line.setAttribute('x2', b.x); line.setAttribute('y2', b.y);
    });
    pulses.forEach((pulse) => {
      const a = positions.get(pulse.dataset.from); const b = positions.get(pulse.dataset.to);
      const t = (time / 5200 + Number(pulse.dataset.phase)) % 1;
      const eased = .5 - Math.cos(t * Math.PI) / 2;
      pulse.setAttribute('cx', a.x + (b.x - a.x) * eased); pulse.setAttribute('cy', a.y + (b.y - a.y) * eased);
      pulse.style.opacity = String(Math.sin(t * Math.PI) * .78);
    });
    graph._capabilityPositions = positions;
    if (graph._activeNode) positionCapabilityDetail(graph, graph._activeNode);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

document.querySelectorAll('[data-capability-graph]').forEach(animateCapabilityGraph);

document.querySelectorAll('[data-capability-graph]').forEach((graph) => {
  const nodes = [...graph.querySelectorAll('.capability-node')];
  const detail = graph.querySelector('[data-capability-detail]');
  const cluster = detail.querySelector('[data-capability-cluster]');
  const title = detail.querySelector('[data-capability-title]');
  const description = detail.querySelector('[data-capability-description]');
  let activeNode = null;
  window.addEventListener('resize', () => { graph._capabilityDetailMetrics = null; }, { passive: true });
  const showCapability = (node) => {
    activeNode?.classList.remove('is-active');
    activeNode?.setAttribute('aria-expanded', 'false');
    graph.querySelectorAll(`line[data-from="${activeNode?.dataset.node}"],line[data-to="${activeNode?.dataset.node}"]`).forEach((line) => line.classList.remove('is-active'));
    activeNode = node;
    graph._activeNode = node;
    node.classList.add('is-active'); node.setAttribute('aria-expanded', 'true');
    graph.querySelectorAll(`line[data-from="${node.dataset.node}"],line[data-to="${node.dataset.node}"]`).forEach((line) => line.classList.add('is-active'));
    cluster.textContent = node.dataset.cluster;
    title.textContent = node.textContent;
    description.textContent = node.dataset.description;
    detail.setAttribute('aria-hidden', 'false');
    detail.classList.add('is-visible');
    graph._capabilityDetailMetrics = null;
    positionCapabilityDetail(graph, node);
  };
  const hideCapability = () => {
    if (!activeNode) return;
    graph.querySelectorAll(`line[data-from="${activeNode.dataset.node}"],line[data-to="${activeNode.dataset.node}"]`).forEach((line) => line.classList.remove('is-active'));
    activeNode.classList.remove('is-active'); activeNode.setAttribute('aria-expanded', 'false');
    activeNode = null;
    graph._activeNode = null;
    detail.classList.remove('is-visible'); detail.setAttribute('aria-hidden', 'true');
  };
  nodes.forEach((node) => {
    node.addEventListener('mouseenter', () => { if (window.matchMedia('(hover: hover)').matches) showCapability(node); });
    node.addEventListener('mouseleave', () => { if (window.matchMedia('(hover: hover)').matches) hideCapability(); });
    node.addEventListener('focus', () => { if (window.matchMedia('(hover: hover)').matches) showCapability(node); });
    node.addEventListener('blur', hideCapability);
    node.addEventListener('click', () => {
      if (window.matchMedia('(hover: hover)').matches) return;
      activeNode === node ? hideCapability() : showCapability(node);
    });
  });
  detail.querySelector('[data-capability-close]').addEventListener('click', hideCapability);
});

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

const updateActiveNav = () => {
  const probe = Math.max(92, window.innerHeight * .32);
  const activeSection = linkedSections.find((section) => {
    const rect = section.getBoundingClientRect();
    return rect.top <= probe && rect.bottom > probe;
  }) || linkedSections.reduce((closest, section) => {
    const distance = Math.abs(section.getBoundingClientRect().top - probe);
    return !closest || distance < closest.distance ? { section, distance } : closest;
  }, null)?.section;
  if (!activeSection) return;
  navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${activeSection.id}`));
};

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
    updateActiveNav();
    updateTimeline();
    updateMapGallery();
    ticking = false;
  });
};

window.addEventListener('scroll', updatePage, { passive: true });
window.addEventListener('resize', updatePage, { passive: true });
updateHeader();
updateActiveNav();
updateTimeline();
updateMapGallery();
