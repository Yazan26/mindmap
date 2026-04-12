import { EINDREFLECTIE } from '../data';
import './ReflectieModal.css';

export default function ReflectieModal({ onClose }) {
  return (
    <div className="reflectie-modal">
      <div className="ref-backdrop" onClick={onClose} />
      <div className="ref-container">
        <button className="btn-icon ref-close" onClick={onClose}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
        <h2 className="ref-title">Eindreflectie & Conclusie</h2>
        <div className="ref-kern">{EINDREFLECTIE.kern}</div>
        <div className="ref-section">
          <div className="ref-section-title" style={{ color: 'var(--secondary)' }}>Sterkste onderdelen</div>
          <ul className="ref-list">
            {EINDREFLECTIE.sterktePunten.map((p, i) => <li key={i}>{p}</li>)}
          </ul>
        </div>
        <div className="ref-section">
          <div className="ref-section-title" style={{ color: 'var(--tertiary)' }}>Leerpunt</div>
          <p className="ref-text">{EINDREFLECTIE.leerpunt}</p>
        </div>
        <div className="ref-section">
          <div className="ref-section-title" style={{ color: 'var(--primary)' }}>Samenhang modules</div>
          <p className="ref-text">{EINDREFLECTIE.samenhang}</p>
        </div>
        <div className="ref-growth">
          <span className="ref-g-text" style={{ color: 'var(--primary)' }}>Technisch denken</span>
          <span className="ref-g-arrow">→</span>
          <span className="ref-g-text" style={{ color: 'var(--secondary)' }}>Breder denken</span>
          <span className="ref-g-arrow">→</span>
          <span className="ref-g-text" style={{ color: 'var(--tertiary)' }}>Contextbewust denken</span>
        </div>
      </div>
    </div>
  );
}
