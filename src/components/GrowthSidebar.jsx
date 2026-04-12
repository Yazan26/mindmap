import { TOPICS, GLOBAL_GLOSSARY } from '../data';
import './GrowthSidebar.css';

export default function GrowthSidebar({ selectedTopic, onClose }) {
  if (!selectedTopic) return null;
  const topicNode = TOPICS.find(t => t.id === selectedTopic);
  if (!topicNode) return null;

  return (
    <div className="sidebar" onClick={(e) => e.stopPropagation()}>
      <div className="sidebar-head">
        <h2>{topicNode.label}</h2>
        <button className="sidebar-close" onClick={onClose} aria-label="Sluiten" />
      </div>

      <div className="sidebar-scroll">
        {topicNode.voorbeeldvraag && (
          <div className="sidebar-cgi-card">
            <h3>CGI Voorbeeldvraag</h3>
            <p>"{topicNode.voorbeeldvraag}"</p>
          </div>
        )}

        <div className="sidebar-block">
          <h3>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            Wat ik deed
          </h3>
          <p>{topicNode.deed}</p>
        </div>

        <div className="sidebar-block highlight-insight">
          <h3>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
            Mijn inzicht
          </h3>
          <p>{topicNode.inzicht}</p>
        </div>

        <div className="sidebar-block">
          <h3>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
            Bewijs
          </h3>
          <p>{topicNode.bewijs}</p>
        </div>

        {topicNode.keywords && topicNode.keywords.length > 0 && (
          <div className="sidebar-keywords">
            <h3>Gerelateerde Begrippen</h3>
            <div className="kw-wrap">
              {topicNode.keywords.map(kw => (
                <div key={kw} className="kw-pill">
                  <strong>{kw}</strong>
                  <span className="kw-tip">{GLOBAL_GLOSSARY[kw] || ''}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
