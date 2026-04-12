import { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import { MODULES, TOPICS } from '../data';
import './MindmapCanvas.css';

// --- Layout constants ---
const MODULE_RADIUS = 320;
const TOPIC_RADIUS = 220;
const MODULE_ANGLES = [-90, 30, 150]; // degrees
const TOPIC_SPREAD_DEG = 28;

function computeBaseLayout(cw, ch) {
  const cx = cw / 2, cy = ch / 2;
  const pos = {};
  pos.center = { x: cx, y: cy };

  MODULES.forEach((mod, mi) => {
    const aRad = (MODULE_ANGLES[mi] * Math.PI) / 180;
    const mx = cx + Math.cos(aRad) * MODULE_RADIUS;
    const my = cy + Math.sin(aRad) * MODULE_RADIUS;
    pos[`module-${mi}`] = { x: mx, y: my };

    const topics = TOPICS.filter(t => t.moduleIndex === mi);
    topics.forEach((topic, ti) => {
      const offset = (ti - (topics.length - 1) / 2) * TOPIC_SPREAD_DEG;
      const tRad = ((MODULE_ANGLES[mi] + offset) * Math.PI) / 180;
      pos[`topic-${topic.id}`] = {
        x: mx + Math.cos(tRad) * TOPIC_RADIUS,
        y: my + Math.sin(tRad) * TOPIC_RADIUS,
      };
    });
  });
  return pos;
}

export default function MindmapCanvas({ selectedModule, selectedTopic, activeCybok, onSelectModule, onSelectTopic, onGoHome }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [size, setSize] = useState({ w: 1400, h: 900 });

  // Camera state
  const [cam, setCam] = useState({ x: 0, y: 0, z: 0.6 });
  const camRef = useRef(cam);
  camRef.current = cam;

  // Drag offsets that persist per-node during session
  const [offsets, setOffsets] = useState({});

  // Refs for drag handling (avoid stale closures)
  const panRef = useRef(null);       // map panning
  const ndRef = useRef(null);        // node dragging
  const clickedRef = useRef(false);  // did user click or drag?

  // ---- Resize ----
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new ResizeObserver(([e]) => {
      setSize({ w: e.contentRect.width, h: e.contentRect.height });
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // ---- Positions ----
  const basePos = useMemo(() => computeBaseLayout(size.w, size.h), [size.w, size.h]);
  const positions = useMemo(() => {
    const p = {};
    for (const [k, v] of Object.entries(basePos)) {
      const o = offsets[k];
      p[k] = o ? { x: v.x + o.dx, y: v.y + o.dy } : { ...v };
    }
    return p;
  }, [basePos, offsets]);

  // ---- Camera auto-focus ----
  useEffect(() => {
    if (selectedModule !== null) {
      const p = positions[`module-${selectedModule}`];
      if (!p) return;
      const z = 1.15;
      setCam({ x: (size.w / 2 - p.x) * z, y: (size.h / 2 - p.y) * z, z });
    } else {
      setCam({ x: 0, y: 0, z: 0.6 });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedModule, size.w, size.h]);

  // ---- Draw canvas lines ----
  useEffect(() => {
    const cvs = canvasRef.current;
    if (!cvs) return;
    const dpr = window.devicePixelRatio || 1;
    cvs.width = size.w * dpr;
    cvs.height = size.h * dpr;
    cvs.style.width = `${size.w}px`;
    cvs.style.height = `${size.h}px`;
    const ctx = cvs.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, size.w, size.h);

    // Module lines
    MODULES.forEach((mod, mi) => {
      const a = positions.center, b = positions[`module-${mi}`];
      if (a && b) glowLine(ctx, a, b, mod.color, 2.8, 0.4);
      TOPICS.filter(t => t.moduleIndex === mi).forEach(t => {
        const tp = positions[`topic-${t.id}`];
        if (b && tp) glowLine(ctx, b, tp, mod.color, 1.4, 0.2);
      });
    });

    // Cross-connections
    if (selectedTopic) {
      const t = TOPICS.find(x => x.id === selectedTopic);
      t?.verbindingen?.forEach(cId => {
        const a = positions[`topic-${t.id}`], b = positions[`topic-${cId}`];
        if (a && b) glowLine(ctx, a, b, '#e966ff', 1.6, 0.35);
      });
    }
  }, [positions, size, selectedTopic]);

  // ---- Pan / node drag handlers ----
  const onPointerDown = useCallback((e) => {
    const nodeEl = e.target.closest('.mn');
    if (nodeEl) {
      // Start possible node drag
      const key = nodeEl.dataset.k;
      const p = positions[key];
      if (!p) return;
      ndRef.current = {
        key, el: nodeEl,
        sx: e.clientX, sy: e.clientY,
        ox: p.x, oy: p.y,
        dx: 0, dy: 0, moved: false,
      };
      clickedRef.current = false;
      e.preventDefault();
      return;
    }
    // Map pan
    panRef.current = {
      sx: e.clientX, sy: e.clientY,
      cx: camRef.current.x, cy: camRef.current.y,
    };
  }, [positions]);

  useEffect(() => {
    const onMove = (e) => {
      if (ndRef.current) {
        const d = ndRef.current;
        const z = camRef.current.z;
        d.dx = (e.clientX - d.sx) / z;
        d.dy = (e.clientY - d.sy) / z;
        if (Math.abs(d.dx) > 4 || Math.abs(d.dy) > 4) d.moved = true;
        if (d.moved) {
          d.el.style.left = `${d.ox + d.dx}px`;
          d.el.style.top = `${d.oy + d.dy}px`;
          d.el.classList.add('dragging');
        }
      }
      if (panRef.current) {
        const p = panRef.current;
        setCam(c => ({ ...c, x: p.cx + (e.clientX - p.sx), y: p.cy + (e.clientY - p.sy) }));
      }
    };
    const onUp = () => {
      if (ndRef.current) {
        const d = ndRef.current;
        d.el.classList.remove('dragging');
        if (d.moved) {
          setOffsets(prev => ({
            ...prev,
            [d.key]: {
              dx: (prev[d.key]?.dx || 0) + d.dx,
              dy: (prev[d.key]?.dy || 0) + d.dy,
            },
          }));
        } else {
          clickedRef.current = true;
        }
        ndRef.current = null;
      }
      panRef.current = null;
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); };
  }, []);

  // Wheel zoom
  const onWheel = useCallback((e) => {
    e.preventDefault();
    const d = e.deltaY > 0 ? -0.06 : 0.06;
    setCam(c => ({ ...c, z: Math.min(2.5, Math.max(0.2, c.z + d)) }));
  }, []);

  // Double-click reset
  const onDblClick = useCallback((e) => {
    if (e.target.closest('.mn')) return;
    setCam({ x: 0, y: 0, z: 0.6 });
    onGoHome();
  }, [onGoHome]);

  // Node click handler (only fires when NOT dragged)
  const handleNodeClick = useCallback((key) => {
    if (!clickedRef.current) return;
    clickedRef.current = false;
    if (key === 'center') { onGoHome(); return; }
    if (key.startsWith('module-')) { onSelectModule(parseInt(key.split('-')[1])); return; }
    if (key.startsWith('topic-')) { onSelectTopic(key.replace('topic-', '')); return; }
  }, [onGoHome, onSelectModule, onSelectTopic]);

  // Node visibility
  const nodeClass = useCallback((type, mi, tid) => {
    if (activeCybok) {
      if (type === 'topic') {
        const t = TOPICS.find(x => x.id === tid);
        return t?.cybokAreas.includes(activeCybok) ? '' : 'dimmed';
      }
      return '';
    }
    if (selectedModule !== null) {
      if (type === 'center') return '';
      if (type === 'module') return mi === selectedModule ? '' : 'dimmed';
      if (type === 'topic') {
        const t = TOPICS.find(x => x.id === tid);
        return t?.moduleIndex === selectedModule ? '' : 'dimmed';
      }
    }
    return '';
  }, [selectedModule, activeCybok]);

  const tf = `translate(${cam.x}px,${cam.y}px) scale(${cam.z})`;

  return (
    <div ref={containerRef} className="mm-wrap" onPointerDown={onPointerDown} onWheel={onWheel} onDoubleClick={onDblClick}>
      <canvas ref={canvasRef} className="mm-cvs" style={{ transform: tf }} />
      <div className="mm-layer" style={{ transform: tf }}>

        {/* Center */}
        <Node k="center" pos={positions.center} cls={`mn-center ${nodeClass('center')}`}
          delay={0} onClick={handleNodeClick}>
          <div className="mn-center-inner">
            <div className="mn-center-title">Keuzemodule<br/>Cybersecurity</div>
            <div className="mn-center-sub">CyBOK · CGI</div>
          </div>
        </Node>

        {/* Modules */}
        {MODULES.map((mod, mi) => (
          <Node key={mod.id} k={`module-${mi}`} pos={positions[`module-${mi}`]}
            cls={`mn-mod ${nodeClass('module', mi)} ${selectedModule === mi ? 'focal' : ''}`}
            delay={(mi + 1) * 50} color={mod.color} onClick={handleNodeClick}>
            <div className="mn-mod-inner" style={{ '--c': mod.color }}>
              <span className="mn-mod-num">Module {mod.number}</span>
              <span className="mn-mod-name">{mod.title}</span>
            </div>
          </Node>
        ))}

        {/* Topics */}
        {TOPICS.map((t, ti) => {
          const mod = MODULES[t.moduleIndex];
          const pk = `topic-${t.id}`;
          return (
            <Node key={t.id} k={pk} pos={positions[pk]}
              cls={`mn-topic ${nodeClass('topic', null, t.id)} ${selectedTopic === t.id ? 'selected' : ''} ${t.voorbeeldvraag ? 'has-q' : ''}`}
              delay={(ti + 4) * 35} color={mod.color} onClick={handleNodeClick}>
              <div className="mn-topic-inner" style={{ '--c': mod.color }}>
                <span className="mn-topic-dot" />
                <span className="mn-topic-text">{t.label}</span>
                {t.voorbeeldvraag && <span className="mn-topic-badge">CGI</span>}
              </div>
            </Node>
          );
        })}
      </div>
    </div>
  );
}

// Simple node wrapper
function Node({ k, pos, cls, delay, color, onClick, children }) {
  if (!pos) return null;
  return (
    <div
      className={`mn ${cls}`}
      data-k={k}
      style={{
        left: pos.x, top: pos.y,
        '--c': color || '#81ecff',
        animationDelay: `${delay || 0}ms`,
      }}
      onClick={() => onClick(k)}
    >
      {children}
    </div>
  );
}

// Canvas line helper
function glowLine(ctx, a, b, color, w, alpha) {
  const dx = b.x - a.x, dy = b.y - a.y;
  const mx = (a.x + b.x) / 2 - dy * 0.05;
  const my = (a.y + b.y) / 2 + dx * 0.05;

  // Glow
  ctx.save();
  ctx.globalAlpha = alpha * 0.2;
  ctx.strokeStyle = color;
  ctx.lineWidth = w + 10;
  ctx.lineCap = 'round';
  ctx.filter = 'blur(8px)';
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.quadraticCurveTo(mx, my, b.x, b.y);
  ctx.stroke();
  ctx.restore();

  // Main
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = w;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.quadraticCurveTo(mx, my, b.x, b.y);
  ctx.stroke();
  ctx.restore();

  // Animated dot
  const t = ((Date.now() % 3000) / 3000);
  const px = (1 - t) * (1 - t) * a.x + 2 * (1 - t) * t * mx + t * t * b.x;
  const py = (1 - t) * (1 - t) * a.y + 2 * (1 - t) * t * my + t * t * b.y;
  ctx.save();
  ctx.globalAlpha = alpha * 0.7;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(px, py, w + 1, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
