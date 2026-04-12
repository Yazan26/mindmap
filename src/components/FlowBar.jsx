import { FLOW_PATH } from '../data';
import './FlowBar.css';

export default function FlowBar({ flowIndex, onGoto, onNext, onPrev, onReflectie }) {
  return (
    <div className="flow-bar">
      <button className="flow-btn" onClick={onPrev}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        <span>Vorige</span>
      </button>
      <div className="flow-indicator">
        {FLOW_PATH.map((step, i) => (
          <div
            key={i}
            className={`flow-dot ${i === flowIndex ? 'active' : ''} ${i < flowIndex ? 'passed' : ''}`}
            onClick={() => onGoto(i)}
            title={step.label}
          />
        ))}
      </div>
      <button className="flow-btn" onClick={onNext}>
        <span>Volgende</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </button>
      <button className="flow-btn flow-btn-accent" onClick={onReflectie}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
        <span>Eindreflectie</span>
      </button>
    </div>
  );
}
