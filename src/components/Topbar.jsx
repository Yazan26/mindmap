import { MODULES, TOPICS } from '../data';
import './Topbar.css';

export default function Topbar({ selectedModule, selectedTopic, onGoHome, onSelectModule, onToggleSearch }) {
  const crumbs = [{ label: 'Overzicht', action: onGoHome }];
  if (selectedModule !== null) {
    const mod = MODULES[selectedModule];
    crumbs.push({ label: `Module ${mod.number}: ${mod.title}`, action: () => onSelectModule(selectedModule) });
  }
  if (selectedTopic) {
    const topic = TOPICS.find(t => t.id === selectedTopic);
    if (topic) crumbs.push({ label: topic.label, action: null });
  }

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="btn-icon" onClick={onGoHome} title="Terug naar overzicht">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12l9-9 9 9"/><path d="M9 21V9h6v12"/></svg>
        </button>
        <div className="topbar-title">
          <span className="topbar-name">Yazan Dawud</span>
          <span className="topbar-sep">·</span>
          <span className="topbar-label">CGI Presentatie</span>
        </div>
      </div>
      <div className="topbar-center">
        {crumbs.map((c, i) => (
          <span key={i}>
            {i > 0 && <span className="bc-sep">›</span>}
            <span
              className={`bc-item ${i === crumbs.length - 1 ? 'bc-active' : ''}`}
              onClick={c.action || undefined}
              style={c.action ? { cursor: 'pointer' } : {}}
            >
              {c.label}
            </span>
          </span>
        ))}
      </div>
      <div className="topbar-right">
        <button className="btn-icon" onClick={onToggleSearch} title="Zoeken (Ctrl+K)">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
        </button>
        <button className="btn-icon" onClick={() => {
          if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
          else document.exitFullscreen().catch(() => {});
        }} title="Volledig scherm">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3"/></svg>
        </button>
      </div>
    </header>
  );
}
