import { MODULES, TOPICS, CYBOK_AREAS } from '../data';
import './DetailPanel.css';

export default function DetailPanel({ topicId, onClose, onSelectTopic }) {
  const topic = TOPICS.find(t => t.id === topicId);
  if (!topic) return null;
  const mod = MODULES[topic.moduleIndex];

  return (
    <aside className="detail-panel" style={{ '--mc': mod.color }}>
      <div className="dp-header">
        <button className="btn-icon" onClick={onClose}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
        <div className="dp-badge" style={{ background: `${mod.color}12`, color: mod.color }}>
          Module {mod.number} · {mod.title}
        </div>
      </div>

      <div className="dp-body">
        <h2 className="dp-title" style={{ color: mod.color }}>{topic.label}</h2>
        <div className="dp-workshop">{topic.workshopCode}</div>

        {topic.voorbeeldvraag && (
          <div className="dp-question">
            <div className="dp-question-label">⚡ Voorbeeldvraag CGI</div>
            <div className="dp-question-text">{topic.voorbeeldvraag}</div>
          </div>
        )}

        <Section icon="💡" title="Wat is het" color={mod.color} delay={0}>{topic.watIsHet}</Section>
        <Section icon="🎯" title="Wat ik heb geleerd" color={mod.color} delay={1}>{topic.watGeleerd}</Section>
        <Section icon="🪞" title="Mijn reflectie" color={mod.color} delay={2} muted>{topic.reflectie}</Section>
        <Section icon="📋" title="Portfolio-bewijs" color={mod.color} delay={3}>{topic.portfolioBewijs}</Section>

        <Section icon="🗺️" title="CyBOK-gebieden" color={mod.color} delay={4}>
          <div className="dp-tags">
            {topic.cybokAreas.map(aId => {
              const a = CYBOK_AREAS[aId];
              return <span key={aId} className="dp-tag" style={{ color: a.color, borderColor: `${a.color}30` }}>{a.icon} {a.label}</span>;
            })}
          </div>
        </Section>

        {topic.verbindingen?.length > 0 && (
          <Section icon="🔗" title="Verbindingen" color={mod.color} delay={5}>
            <div className="dp-connections">
              {topic.verbindingen.map(cId => {
                const c = TOPICS.find(t => t.id === cId);
                if (!c) return null;
                return <button key={cId} className="dp-conn" style={{ color: MODULES[c.moduleIndex].color }} onClick={() => onSelectTopic(cId)}>{c.label}</button>;
              })}
            </div>
          </Section>
        )}

        {topic.presentatieTip && (
          <Section icon="🎤" title="Presentatietip" color="var(--secondary)" delay={6}>
            <div className="dp-tip">{topic.presentatieTip}</div>
          </Section>
        )}
      </div>
    </aside>
  );
}

function Section({ icon, title, color, delay = 0, muted, children }) {
  return (
    <div className="dp-section" style={{ animationDelay: `${delay * 60}ms` }}>
      <div className="dp-section-header">
        <div className="dp-section-icon" style={{ background: `${color}12` }}>{icon}</div>
        <div className="dp-section-title" style={{ color }}>{title}</div>
      </div>
      <div className={`dp-section-content ${muted ? 'muted' : ''}`}>
        {typeof children === 'string' ? children : children}
      </div>
    </div>
  );
}
