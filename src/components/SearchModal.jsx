import { useState, useRef, useEffect } from 'react';
import { MODULES, TOPICS, CYBOK_AREAS } from '../data';
import './SearchModal.css';

export default function SearchModal({ onClose, onSelectTopic, onSelectModule, onToggleCybok }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const q = query.toLowerCase().trim();
  let results = [];

  TOPICS.forEach(topic => {
    const mod = MODULES[topic.moduleIndex];
    const text = [topic.label, topic.watIsHet, topic.watGeleerd, topic.workshopCode, topic.voorbeeldvraag || ''].join(' ').toLowerCase();
    if (!q || text.includes(q)) {
      results.push({ type: 'topic', id: topic.id, title: topic.label, meta: `Module ${mod.number} · ${topic.workshopCode}`, color: mod.color, icon: topic.voorbeeldvraag ? '❓' : '📌', hasQ: !!topic.voorbeeldvraag });
    }
  });

  Object.values(CYBOK_AREAS).forEach(area => {
    if (!q || area.label.toLowerCase().includes(q)) {
      results.push({ type: 'cybok', id: area.id, title: area.label, meta: 'CyBOK Knowledge Area', color: area.color, icon: area.icon });
    }
  });

  MODULES.forEach((mod, i) => {
    if (!q || mod.title.toLowerCase().includes(q)) {
      results.push({ type: 'module', id: i, title: `Module ${mod.number}: ${mod.title}`, meta: mod.subtitle, color: mod.color, icon: '📦' });
    }
  });

  results = results.slice(0, 18);

  const handleSelect = (r) => {
    onClose();
    if (r.type === 'topic') onSelectTopic(r.id);
    else if (r.type === 'module') onSelectModule(r.id);
    else if (r.type === 'cybok') onToggleCybok(r.id);
  };

  const highlight = (text) => {
    if (!q) return text;
    const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.replace(re, '<strong class="hl">$1</strong>');
  };

  return (
    <div className="search-modal">
      <div className="search-backdrop" onClick={onClose} />
      <div className="search-container">
        <div className="search-input-wrap">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <input ref={inputRef} value={query} onChange={e => setQuery(e.target.value)} placeholder="Zoek een onderwerp, CyBOK-area of module..." onKeyDown={e => e.key === 'Escape' && onClose()} />
          <kbd>ESC</kbd>
        </div>
        <div className="search-results">
          {results.map((r, i) => (
            <div key={`${r.type}-${r.id}-${i}`} className="sr-item" onClick={() => handleSelect(r)}>
              <div className="sr-icon" style={{ background: `${r.color}12` }}>{r.icon}</div>
              <div className="sr-info">
                <div className="sr-title" dangerouslySetInnerHTML={{ __html: highlight(r.title) }} />
                <div className="sr-meta">{r.meta}</div>
              </div>
              {r.hasQ && <span className="sr-badge">CGI Vraag</span>}
            </div>
          ))}
          {results.length === 0 && q && <div className="sr-empty">Geen resultaten gevonden</div>}
        </div>
      </div>
    </div>
  );
}
