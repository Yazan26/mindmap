// ============================================================
// CyBOK Mindmap CGI — Interactive Presentation Engine
// ============================================================

// --- State ---
let state = {
  view: 'landing', // landing | overview | module | topic
  selectedModule: null,
  selectedTopic: null,
  flowIndex: -1,
  activeCybok: null,
  panX: 0,
  panY: 0,
  zoom: 1,
  isDragging: false,
  dragStartX: 0,
  dragStartY: 0,
  panStartX: 0,
  panStartY: 0,
};

// Presentation flow: ordered path through the content
const FLOW_PATH = [
  { type: 'overview', label: 'Overzicht' },
  { type: 'module', index: 0, label: 'Module 1' },
  { type: 'topic', id: 'cybercrime', label: 'Cybercrime' },
  { type: 'topic', id: 'governance', label: 'Governance' },
  { type: 'topic', id: 'risico_assessment', label: 'Risicoanalyse' },
  { type: 'topic', id: 'beveiligingsmaatregelen', label: 'Maatregelen' },
  { type: 'module', index: 1, label: 'Module 2' },
  { type: 'topic', id: 'bcm', label: 'BCM' },
  { type: 'topic', id: 'secure_dev', label: 'Secure Dev' },
  { type: 'topic', id: 'weerbaarheid_software', label: 'Weerbaarheid' },
  { type: 'module', index: 2, label: 'Module 3' },
  { type: 'topic', id: 'cyber_kill_chain', label: 'Kill Chain' },
  { type: 'topic', id: 'ai_security', label: 'AI & Security' },
  { type: 'topic', id: 'forensics', label: 'Forensics' },
  { type: 'topic', id: 'gesprekspartner', label: 'Gesprekspartner' },
  { type: 'reflectie', label: 'Eindreflectie' },
];

// --- DOM refs ---
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
  initGrowthSidebar();
  initCybokBar();
  initKeyboard();
  initMindmapInteraction();
  initParticles();
});

// --- Landing / Start ---
function startPresentation() {
  const overlay = $('#landing-overlay');
  overlay.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  overlay.style.opacity = '0';
  overlay.style.transform = 'scale(1.05)';
  setTimeout(() => {
    overlay.classList.add('hidden');
    $('#topbar').classList.remove('hidden');
    $('#main-canvas').classList.remove('hidden');
    $('#flow-bar').classList.remove('hidden');
    state.view = 'overview';
    state.flowIndex = 0;
    state.zoom = 0.7;
    renderMindmap();
    updateFlowIndicator();
    updateGrowthSidebar();
    updateTransform();
  }, 500);
}

// --- Growth Sidebar ---
function initGrowthSidebar() {
  const container = $('#growth-timeline');
  GROWTH_JOURNEY.forEach((step, i) => {
    const el = document.createElement('div');
    el.className = 'growth-step';
    el.dataset.index = i;
    el.innerHTML = `
      <div class="growth-step-phase">${step.phase}</div>
      <div class="growth-step-label">${step.label}</div>
      <div class="growth-step-desc">${step.description}</div>
    `;
    el.addEventListener('click', () => {
      if (step.module === 0) goHome();
      else if (step.module > 0 && step.module <= 3) selectModule(step.module - 1);
    });
    container.appendChild(el);
  });
}

function updateGrowthSidebar() {
  const steps = $$('.growth-step');
  let activeIndex = 0;
  if (state.selectedModule !== null) activeIndex = state.selectedModule + 1;
  if (state.selectedModule === 2) activeIndex = 4;
  
  steps.forEach((el, i) => {
    el.classList.remove('active', 'completed');
    if (i === activeIndex) el.classList.add('active');
    else if (i < activeIndex) el.classList.add('completed');
  });
}

// --- CyBOK Bar ---
function initCybokBar() {
  const container = $('#cybok-bar-inner');
  Object.values(CYBOK_AREAS).forEach(area => {
    const tag = document.createElement('div');
    tag.className = 'cybok-tag';
    tag.dataset.id = area.id;
    tag.style.color = area.color;
    tag.style.borderColor = 'transparent';
    tag.innerHTML = `<span class="tag-icon">${area.icon}</span><span>${area.label}</span>`;
    tag.addEventListener('click', () => toggleCybokFilter(area.id));
    container.appendChild(tag);
  });
}

function toggleCybokFilter(areaId) {
  if (state.activeCybok === areaId) {
    state.activeCybok = null;
    $$('.cybok-tag').forEach(t => {
      t.classList.remove('active');
      t.style.borderColor = 'transparent';
      t.style.background = 'rgba(32, 38, 51, 0.5)';
    });
    $$('.node').forEach(n => n.classList.remove('dimmed', 'highlighted'));
  } else {
    state.activeCybok = areaId;
    const area = CYBOK_AREAS[areaId];
    $$('.cybok-tag').forEach(t => {
      if (t.dataset.id === areaId) {
        t.classList.add('active');
        t.style.borderColor = area.color;
        t.style.background = `${area.color}15`;
      } else {
        t.classList.remove('active');
        t.style.borderColor = 'transparent';
        t.style.background = 'rgba(32, 38, 51, 0.5)';
      }
    });
    // Highlight matching nodes
    $$('.node[data-topic-id]').forEach(n => {
      const topic = TOPICS.find(t => t.id === n.dataset.topicId);
      if (topic && topic.cybokAreas.includes(areaId)) {
        n.classList.remove('dimmed');
        n.classList.add('highlighted');
      } else {
        n.classList.add('dimmed');
        n.classList.remove('highlighted');
      }
    });
    // Module nodes stay visible
    $$('.node[data-module-index]').forEach(n => {
      n.classList.remove('dimmed');
    });
    $$('.node[data-center]').forEach(n => n.classList.remove('dimmed'));
  }
}

// --- Mindmap Rendering ---
function renderMindmap() {
  const nodesLayer = $('#nodes-layer');
  const canvas = $('#mindmap-canvas');
  nodesLayer.innerHTML = '';

  const container = $('.mindmap-container');
  const cw = container.clientWidth;
  const ch = container.clientHeight;
  const cx = cw / 2;
  const cy = ch / 2;

  // Store positions for line drawing
  const positions = {};

  // Center node
  const centerNode = createNode('center', {
    x: cx - 120,
    y: cy - 45,
    content: `
      <div class="node-center" onclick="goHome()">
        <div class="node-center-title">Keuzemodule Cybersecurity</div>
        <div class="node-center-sub">CGI · CyBOK</div>
      </div>
    `
  });
  centerNode.dataset.center = 'true';
  nodesLayer.appendChild(centerNode);
  positions['center'] = { x: cx, y: cy };

  // Module nodes – wider spread to avoid overlap
  const moduleAngles = [-90, 30, 150]; // degrees: top, bottom-right, bottom-left
  const moduleRadius = 280;

  MODULES.forEach((mod, mi) => {
    const angle = (moduleAngles[mi] * Math.PI) / 180;
    const mx = cx + Math.cos(angle) * moduleRadius;
    const my = cy + Math.sin(angle) * moduleRadius;

    const modNode = createNode('module', {
      x: mx - 90,
      y: my - 35,
      content: `
        <div class="node-module" style="border: 1px solid ${mod.color}30; box-shadow: 0 0 24px ${mod.color}15;" onclick="selectModule(${mi})">
          <div class="node-number" style="color: ${mod.color};">Module ${mod.number}</div>
          <div class="node-title" style="color: ${mod.color};">${mod.title}</div>
        </div>
      `
    });
    modNode.dataset.moduleIndex = mi;
    nodesLayer.appendChild(modNode);
    positions[`module-${mi}`] = { x: mx, y: my };

    // Topic nodes for this module – wider spread, more radius
    const topics = TOPICS.filter(t => t.moduleIndex === mi);
    const topicRadius = 200;
    const topicSpread = 35; // degrees between topics
    const baseAngle = moduleAngles[mi];

    topics.forEach((topic, ti) => {
      const spreadOffset = (ti - (topics.length - 1) / 2) * topicSpread;
      const tAngle = ((baseAngle + spreadOffset) * Math.PI) / 180;
      const tx = mx + Math.cos(tAngle) * topicRadius;
      const ty = my + Math.sin(tAngle) * topicRadius;

      const topicNode = createNode('topic', {
        x: tx - 70,
        y: ty - 14,
        content: `
          <div class="node-topic ${topic.voorbeeldvraag ? 'has-question' : ''}" style="border: 1px solid ${mod.color}20;" onclick="selectTopic('${topic.id}')">
            <span class="topic-dot" style="background: ${mod.color};"></span>
            <span>${topic.label}</span>
          </div>
        `
      });
      topicNode.dataset.topicId = topic.id;
      topicNode.style.setProperty('--glow-color', `${mod.color}40`);
      nodesLayer.appendChild(topicNode);
      positions[`topic-${topic.id}`] = { x: tx, y: ty };
    });
  });

  // Draw connections on canvas
  drawConnections(canvas, positions);

  // Apply initial transform
  updateTransform();
}

function createNode(type, { x, y, content }) {
  const node = document.createElement('div');
  node.className = `node node-type-${type}`;
  node.style.left = `${x}px`;
  node.style.top = `${y}px`;
  node.innerHTML = content;
  return node;
}

function drawConnections(canvas, positions) {
  const container = $('.mindmap-container');
  canvas.width = container.clientWidth;
  canvas.height = container.clientHeight;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Center to modules
  MODULES.forEach((mod, mi) => {
    const from = positions['center'];
    const to = positions[`module-${mi}`];
    if (from && to) {
      drawGlowLine(ctx, from, to, mod.color, 2, 0.4);
    }

    // Module to topics
    const topics = TOPICS.filter(t => t.moduleIndex === mi);
    topics.forEach(topic => {
      const topicPos = positions[`topic-${topic.id}`];
      if (to && topicPos) {
        drawGlowLine(ctx, to, topicPos, mod.color, 1.2, 0.2);
      }
    });
  });
}

function drawGlowLine(ctx, from, to, color, width, opacity) {
  // Deterministic slight curve based on positions for organic feel
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const perpX = -dy * 0.08;
  const perpY = dx * 0.08;
  const midX = (from.x + to.x) / 2 + perpX;
  const midY = (from.y + to.y) / 2 + perpY;

  // Glow layer
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.quadraticCurveTo(midX, midY, to.x, to.y);
  ctx.strokeStyle = color;
  ctx.globalAlpha = opacity * 0.3;
  ctx.lineWidth = width + 6;
  ctx.lineCap = 'round';
  ctx.filter = 'blur(4px)';
  ctx.stroke();
  ctx.restore();
  
  // Main line
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.quadraticCurveTo(midX, midY, to.x, to.y);
  ctx.strokeStyle = color;
  ctx.globalAlpha = opacity;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.restore();
}

// --- Mindmap Interaction (Pan & Zoom) ---
function initMindmapInteraction() {
  const container = $('.mindmap-container');
  if (!container) return;

  container.addEventListener('mousedown', (e) => {
    if (e.target.closest('.node')) return;
    state.isDragging = true;
    state.dragStartX = e.clientX;
    state.dragStartY = e.clientY;
    state.panStartX = state.panX;
    state.panStartY = state.panY;
  });

  window.addEventListener('mousemove', (e) => {
    if (!state.isDragging) return;
    state.panX = state.panStartX + (e.clientX - state.dragStartX);
    state.panY = state.panStartY + (e.clientY - state.dragStartY);
    updateTransform();
  });

  window.addEventListener('mouseup', () => {
    state.isDragging = false;
  });

  container.addEventListener('wheel', (e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.08 : 0.08;
    state.zoom = Math.max(0.3, Math.min(2.5, state.zoom + delta));
    updateTransform();
  }, { passive: false });
}

function updateTransform() {
  const nodesLayer = $('#nodes-layer');
  const canvas = $('#mindmap-canvas');
  if (!nodesLayer) return;
  const t = `translate(${state.panX}px, ${state.panY}px) scale(${state.zoom})`;
  nodesLayer.style.transform = t;
  canvas.style.transform = t;
}

function resetView() {
  state.panX = 0;
  state.panY = 0;
  state.zoom = 1;
  updateTransform();
}

// --- Navigation ---
function goHome() {
  state.view = 'overview';
  state.selectedModule = null;
  state.selectedTopic = null;
  state.activeCybok = null;
  closeDetail();
  resetView();
  renderMindmap();
  updateBreadcrumb();
  updateGrowthSidebar();
  // Reset cybok filter
  $$('.cybok-tag').forEach(t => {
    t.classList.remove('active');
    t.style.borderColor = 'transparent';
    t.style.background = 'rgba(32, 38, 51, 0.5)';
  });
  $$('.node').forEach(n => n.classList.remove('dimmed', 'highlighted'));
}

function selectModule(index) {
  state.view = 'module';
  state.selectedModule = index;
  state.selectedTopic = null;
  closeDetail();
  
  // Zoom into the module area
  const mod = MODULES[index];
  const container = $('.mindmap-container');
  const cw = container.clientWidth;
  const ch = container.clientHeight;
  const moduleAngles = [-90, 30, 150];
  const moduleRadius = 280;
  const angle = (moduleAngles[index] * Math.PI) / 180;
  const mx = cw / 2 + Math.cos(angle) * moduleRadius;
  const my = ch / 2 + Math.sin(angle) * moduleRadius;

  state.zoom = 1.4;
  state.panX = (cw / 2 - mx) * state.zoom;
  state.panY = (ch / 2 - my) * state.zoom;
  updateTransform();

  // Highlight module nodes
  $$('.node').forEach(n => {
    if (n.dataset.center === 'true') {
      n.classList.remove('dimmed');
    } else if (n.dataset.moduleIndex == index) {
      n.classList.remove('dimmed');
      n.classList.add('highlighted');
    } else if (n.dataset.topicId) {
      const topic = TOPICS.find(t => t.id === n.dataset.topicId);
      if (topic && topic.moduleIndex === index) {
        n.classList.remove('dimmed');
        n.classList.add('highlighted');
      } else {
        n.classList.add('dimmed');
        n.classList.remove('highlighted');
      }
    } else {
      n.classList.add('dimmed');
      n.classList.remove('highlighted');
    }
  });

  updateBreadcrumb();
  updateGrowthSidebar();
}

function selectTopic(topicId) {
  const topic = TOPICS.find(t => t.id === topicId);
  if (!topic) return;

  state.view = 'topic';
  state.selectedTopic = topicId;
  state.selectedModule = topic.moduleIndex;

  // Highlight selected node
  $$('.node').forEach(n => {
    n.classList.remove('selected');
    if (n.dataset.topicId === topicId) {
      n.classList.add('selected');
    }
  });

  // Show detail panel
  showDetail(topic);
  updateBreadcrumb();
  updateGrowthSidebar();
}

// --- Detail Panel ---
function showDetail(topic) {
  const panel = $('#detail-panel');
  const body = $('#detail-body');
  const badge = $('#detail-module-badge');
  const mod = MODULES[topic.moduleIndex];

  badge.textContent = `Module ${mod.number} · ${mod.title}`;
  badge.style.background = `${mod.color}15`;
  badge.style.color = mod.color;

  let html = `
    <div class="detail-title" style="color: ${mod.color};">${topic.label}</div>
    <div class="detail-workshop">${topic.workshopCode}</div>
  `;

  // Voorbeeldvraag
  if (topic.voorbeeldvraag) {
    html += `
      <div class="detail-question-box">
        <div class="detail-question-label">Voorbeeldvraag CGI</div>
        <div class="detail-question-text">${topic.voorbeeldvraag}</div>
      </div>
    `;
  }

  // Wat is het
  html += detailSection('💡', 'Wat is het', topic.watIsHet, mod.color);
  
  // Wat ik heb geleerd
  html += detailSection('🎯', 'Wat ik heb geleerd', topic.watGeleerd, mod.color);
  
  // Mijn reflectie
  html += detailSection('🪞', 'Mijn reflectie', topic.reflectie, mod.color, true);

  // Portfolio bewijs
  html += detailSection('📋', 'Portfolio-bewijs', topic.portfolioBewijs, mod.color);

  // CyBOK mapping
  html += `
    <div class="detail-section">
      <div class="detail-section-header">
        <div class="detail-section-icon" style="background: ${mod.color}15;">🗺️</div>
        <div class="detail-section-title" style="color: ${mod.color};">CyBOK-gebieden</div>
      </div>
      <div class="detail-cybok-tags">
        ${topic.cybokAreas.map(areaId => {
          const area = CYBOK_AREAS[areaId];
          return `<div class="detail-cybok-tag" style="color: ${area.color}; border: 1px solid ${area.color}30;">
            <span>${area.icon}</span>
            <span>${area.label}</span>
          </div>`;
        }).join('')}
      </div>
    </div>
  `;

  // Connections
  if (topic.verbindingen && topic.verbindingen.length > 0) {
    html += `
      <div class="detail-section">
        <div class="detail-section-header">
          <div class="detail-section-icon" style="background: ${mod.color}15;">🔗</div>
          <div class="detail-section-title" style="color: ${mod.color};">Verbindingen</div>
        </div>
        <div class="detail-connections">
          ${topic.verbindingen.map(connId => {
            const conn = TOPICS.find(t => t.id === connId);
            if (!conn) return '';
            const connMod = MODULES[conn.moduleIndex];
            return `<div class="detail-connection-chip" style="color: ${connMod.color};" onclick="selectTopic('${conn.id}')">${conn.label}</div>`;
          }).join('')}
        </div>
      </div>
    `;
  }

  // Presentation tip
  if (topic.presentatieTip) {
    html += `
      <div class="detail-section">
        <div class="detail-section-header">
          <div class="detail-section-icon" style="background: rgba(69, 254, 201, 0.1);">🎤</div>
          <div class="detail-section-title" style="color: var(--secondary);">Presentatietip</div>
        </div>
        <div class="detail-tip-box">${topic.presentatieTip}</div>
      </div>
    `;
  }

  body.innerHTML = html;
  panel.classList.remove('hidden');

  // Adjust mindmap for panel
  adjustForPanel(true);
}

function detailSection(icon, title, content, color, muted = false) {
  return `
    <div class="detail-section">
      <div class="detail-section-header">
        <div class="detail-section-icon" style="background: ${color}15;">${icon}</div>
        <div class="detail-section-title" style="color: ${color};">${title}</div>
      </div>
      <div class="detail-section-content ${muted ? 'muted' : ''}">${content}</div>
    </div>
  `;
}

function closeDetail() {
  const panel = $('#detail-panel');
  panel.classList.add('hidden');
  $$('.node').forEach(n => n.classList.remove('selected'));
  adjustForPanel(false);
}

function adjustForPanel(open) {
  const cybokBar = $('#cybok-bar');
  if (open) {
    cybokBar.style.right = '420px';
  } else {
    cybokBar.style.right = '0';
  }
}

// --- Breadcrumb ---
function updateBreadcrumb() {
  const bc = $('#breadcrumb');
  let items = [{ label: 'Overzicht', action: 'goHome()' }];

  if (state.selectedModule !== null) {
    const mod = MODULES[state.selectedModule];
    items.push({ label: `Module ${mod.number}: ${mod.title}`, action: `selectModule(${state.selectedModule})` });
  }

  if (state.selectedTopic) {
    const topic = TOPICS.find(t => t.id === state.selectedTopic);
    if (topic) {
      items.push({ label: topic.label, action: null });
    }
  }

  bc.innerHTML = items.map((item, i) => {
    const isLast = i === items.length - 1;
    const sep = i > 0 ? '<span class="breadcrumb-sep">›</span>' : '';
    if (isLast) {
      return `${sep}<span class="breadcrumb-item breadcrumb-active">${item.label}</span>`;
    }
    return `${sep}<span class="breadcrumb-item" onclick="${item.action}">${item.label}</span>`;
  }).join('');
}

// --- Presentation Flow ---
function updateFlowIndicator() {
  const container = $('#flow-indicator');
  container.innerHTML = FLOW_PATH.map((step, i) => {
    let cls = 'flow-dot';
    if (i === state.flowIndex) cls += ' active';
    else if (i < state.flowIndex) cls += ' passed';
    return `<div class="${cls}" onclick="flowGoto(${i})" title="${step.label}"></div>`;
  }).join('');
}

function flowGoto(index) {
  if (index < 0 || index >= FLOW_PATH.length) return;
  state.flowIndex = index;
  const step = FLOW_PATH[index];

  if (step.type === 'overview') {
    goHome();
  } else if (step.type === 'module') {
    selectModule(step.index);
  } else if (step.type === 'topic') {
    selectTopic(step.id);
  } else if (step.type === 'reflectie') {
    showReflectie();
  }

  updateFlowIndicator();
}

function flowNext() {
  const next = state.flowIndex + 1;
  if (next < FLOW_PATH.length) flowGoto(next);
}

function flowPrev() {
  const prev = state.flowIndex - 1;
  if (prev >= 0) flowGoto(prev);
}

// --- Eindreflectie ---
function showReflectie() {
  const modal = $('#reflectie-modal');
  const content = $('#reflectie-content');

  content.innerHTML = `
    <div class="reflectie-title">Eindreflectie & Conclusie</div>
    <div class="reflectie-kern">${EINDREFLECTIE.kern}</div>
    
    <div class="reflectie-section">
      <div class="reflectie-section-title" style="color: var(--secondary);">Sterkste onderdelen</div>
      <ul class="reflectie-list">
        ${EINDREFLECTIE.sterktePunten.map(p => `<li>${p}</li>`).join('')}
      </ul>
    </div>

    <div class="reflectie-section">
      <div class="reflectie-section-title" style="color: var(--tertiary);">Leerpunt</div>
      <div style="padding-left: var(--sp-5); font-size: 14px; color: var(--on-surface); line-height: 1.6;">${EINDREFLECTIE.leerpunt}</div>
    </div>

    <div class="reflectie-section">
      <div class="reflectie-section-title" style="color: var(--primary);">Samenhang modules</div>
      <div style="padding-left: var(--sp-5); font-size: 14px; color: var(--on-surface); line-height: 1.6;">${EINDREFLECTIE.samenhang}</div>
    </div>

    <div class="reflectie-growth">
      <div class="reflectie-growth-line" style="color: var(--primary);">Technisch denken</div>
      <div class="reflectie-growth-arrow">→</div>
      <div class="reflectie-growth-line" style="color: var(--secondary);">Breder denken</div>
      <div class="reflectie-growth-arrow">→</div>
      <div class="reflectie-growth-line" style="color: var(--tertiary);">Contextbewust denken</div>
    </div>
  `;

  modal.classList.remove('hidden');
}

function closeReflectie() {
  $('#reflectie-modal').classList.add('hidden');
}

// --- Search ---
function toggleSearch() {
  const modal = $('#search-modal');
  const input = $('#search-input');
  if (modal.classList.contains('hidden')) {
    modal.classList.remove('hidden');
    input.value = '';
    input.focus();
    renderSearchResults('');
    input.addEventListener('input', (e) => renderSearchResults(e.target.value));
  } else {
    modal.classList.add('hidden');
  }
}

function renderSearchResults(query) {
  const container = $('#search-results');
  const q = query.toLowerCase().trim();

  let results = [];

  // Search topics
  TOPICS.forEach(topic => {
    const mod = MODULES[topic.moduleIndex];
    const searchText = [
      topic.label, topic.watIsHet, topic.watGeleerd, topic.reflectie,
      topic.voorbeeldvraag || '', topic.workshopCode,
      ...topic.cybokAreas.map(a => CYBOK_AREAS[a].label),
    ].join(' ').toLowerCase();

    if (!q || searchText.includes(q)) {
      results.push({
        type: 'topic',
        id: topic.id,
        title: topic.label,
        meta: `Module ${mod.number} · ${topic.workshopCode}`,
        color: mod.color,
        icon: topic.voorbeeldvraag ? '❓' : '📌',
        hasQuestion: !!topic.voorbeeldvraag,
      });
    }
  });

  // Search CyBOK areas
  Object.values(CYBOK_AREAS).forEach(area => {
    if (!q || area.label.toLowerCase().includes(q)) {
      results.push({
        type: 'cybok',
        id: area.id,
        title: area.label,
        meta: 'CyBOK Knowledge Area',
        color: area.color,
        icon: area.icon,
      });
    }
  });

  // Search modules
  MODULES.forEach((mod, i) => {
    const searchText = [mod.title, mod.subtitle, mod.portfolioSamenvatting].join(' ').toLowerCase();
    if (!q || searchText.includes(q)) {
      results.push({
        type: 'module',
        id: i,
        title: `Module ${mod.number}: ${mod.title}`,
        meta: mod.subtitle,
        color: mod.color,
        icon: '📦',
      });
    }
  });

  // Limit results
  if (q) results = results.slice(0, 15);
  else results = results.slice(0, 20);

  container.innerHTML = results.map(r => `
    <div class="search-result-item" onclick="searchSelect('${r.type}', '${r.id}')">
      <div class="result-icon" style="background: ${r.color}15;">${r.icon}</div>
      <div class="result-info">
        <div class="result-title">${highlightMatch(r.title, q)}</div>
        <div class="result-meta">${r.meta}</div>
      </div>
      ${r.hasQuestion ? '<span class="result-badge" style="background: rgba(233,102,255,0.1); color: var(--tertiary);">CGI Vraag</span>' : ''}
    </div>
  `).join('');

  if (results.length === 0 && q) {
    container.innerHTML = '<div style="padding: 24px; text-align: center; color: var(--outline);">Geen resultaten gevonden</div>';
  }
}

function highlightMatch(text, query) {
  if (!query) return text;
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  return text.replace(regex, '<strong style="color: var(--primary);">$1</strong>');
}

function searchSelect(type, id) {
  toggleSearch();
  if (type === 'topic') selectTopic(id);
  else if (type === 'module') selectModule(parseInt(id));
  else if (type === 'cybok') toggleCybokFilter(id);
}

// --- Keyboard ---
function initKeyboard() {
  document.addEventListener('keydown', (e) => {
    // Ctrl+K or / for search
    if ((e.ctrlKey && e.key === 'k') || (e.key === '/' && !e.target.closest('input'))) {
      e.preventDefault();
      toggleSearch();
      return;
    }

    // Escape
    if (e.key === 'Escape') {
      const searchModal = $('#search-modal');
      const reflectieModal = $('#reflectie-modal');
      if (!searchModal.classList.contains('hidden')) { toggleSearch(); return; }
      if (!reflectieModal.classList.contains('hidden')) { closeReflectie(); return; }
      if (state.selectedTopic) { closeDetail(); state.selectedTopic = null; updateBreadcrumb(); return; }
      if (state.selectedModule !== null) { goHome(); return; }
    }

    // Arrow keys for flow
    if (e.key === 'ArrowRight' && !e.target.closest('input')) { flowNext(); }
    if (e.key === 'ArrowLeft' && !e.target.closest('input')) { flowPrev(); }

    // Home key
    if (e.key === 'Home') { goHome(); }

    // Number keys for modules
    if (e.key === '1') selectModule(0);
    if (e.key === '2') selectModule(1);
    if (e.key === '3') selectModule(2);

    // R for reflectie
    if (e.key === 'r' && !e.target.closest('input')) showReflectie();

    // F for fullscreen
    if (e.key === 'f' && !e.target.closest('input')) toggleFullscreen();

    // 0 for reset view
    if (e.key === '0') { resetView(); }
  });
}

// --- Fullscreen ---
function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen().catch(() => {});
  }
}

// --- Particles ---
function initParticles() {
  const body = document.body;
  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    const size = Math.random() * 3 + 1;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const duration = Math.random() * 20 + 15;
    const dx = (Math.random() - 0.5) * 200;
    const dy = (Math.random() - 0.5) * 200;
    const colors = ['rgba(129,236,255,0.3)', 'rgba(69,254,201,0.2)', 'rgba(233,102,255,0.2)'];
    const color = colors[Math.floor(Math.random() * colors.length)];

    particle.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${x}%;
      top: ${y}%;
      background: ${color};
      --dx: ${dx}px;
      --dy: ${dy}px;
      animation-duration: ${duration}s;
      animation-delay: ${Math.random() * -20}s;
    `;
    body.appendChild(particle);
  }
}

// --- Window resize ---
window.addEventListener('resize', () => {
  if (state.view !== 'landing') {
    renderMindmap();
  }
});
