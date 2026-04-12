import { useState } from 'react';
import { GLOBAL_GLOSSARY } from '../data';
import './GlobalGlossary.css';

export default function GlobalGlossary() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');

  const terms = Object.keys(GLOBAL_GLOSSARY).sort((a, b) => a.localeCompare(b));
  const filtered = terms.filter(t => t.toLowerCase().includes(search.toLowerCase()) || GLOBAL_GLOSSARY[t].toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <button className="gg-trigger" onClick={() => setIsOpen(true)}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
        <span>Kernbegrippen</span>
      </button>

      {isOpen && (
        <div className="gg-overlay" onClick={() => setIsOpen(false)}>
          <div className="gg-modal" onClick={e => e.stopPropagation()}>
            <div className="gg-head">
              <h2>Begrippenlijst</h2>
              <button className="gg-close" onClick={() => setIsOpen(false)} aria-label="Sluiten" />
            </div>
            
            <div className="gg-search-wrap">
              <input 
                type="text" 
                placeholder="Zoek een begrip... (bijv. NIST, STRIDE)" 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                autoFocus
              />
            </div>

            <div className="gg-list">
              {filtered.length === 0 ? (
                <div className="gg-empty">Geen begrippen gevonden.</div>
              ) : (
                filtered.map(term => (
                  <div key={term} className="gg-item">
                    <h3>{term}</h3>
                    <p>{GLOBAL_GLOSSARY[term]}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
