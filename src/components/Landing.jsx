import './Landing.css';

export default function Landing({ onStart }) {
  return (
    <div className="landing-overlay">
      <div className="landing-content">
        <div className="landing-glow" />
        <h1 className="landing-title">Keuzemodule<br /><span className="gradient-text">Cybersecurity</span></h1>
        <p className="landing-subtitle">Criterium Gericht Interview</p>
        <div className="landing-meta">
          <span>Yazan Dawud</span>
          <span className="dot">·</span>
          <span>2233343</span>
          <span className="dot">·</span>
          <span>CyBOK Mindmap</span>
        </div>
        <div className="landing-growth">
          <div className="growth-start">Technisch denken</div>
          <svg viewBox="0 0 200 20" width="200" height="20">
            <defs>
              <linearGradient id="arrow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#81ecff" />
                <stop offset="50%" stopColor="#45fec9" />
                <stop offset="100%" stopColor="#e966ff" />
              </linearGradient>
            </defs>
            <line x1="0" y1="10" x2="185" y2="10" stroke="url(#arrow-grad)" strokeWidth="2" />
            <polygon points="185,5 195,10 185,15" fill="#e966ff" />
          </svg>
          <div className="growth-end">Contextbewust denken</div>
        </div>
        <button className="btn-primary" onClick={onStart}>
          <span>Start Presentatie</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
        </button>
      </div>
    </div>
  );
}
