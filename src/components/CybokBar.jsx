import { CYBOK_AREAS } from '../data';
import './CybokBar.css';

export default function CybokBar({ activeCybok, onToggle, panelOpen }) {
  return (
    <div className="cybok-bar" style={{ right: panelOpen ? 460 : 0 }}>
      <div className="cybok-bar-inner">
        {Object.values(CYBOK_AREAS).map(area => (
          <div
            key={area.id}
            className={`cybok-tag ${activeCybok === area.id ? 'active' : ''}`}
            style={{
              color: area.color,
              borderColor: activeCybok === area.id ? area.color : 'transparent',
              background: activeCybok === area.id ? `${area.color}12` : 'rgba(32,38,51,0.45)',
            }}
            onClick={() => onToggle(activeCybok === area.id ? null : area.id)}
          >
            <span className="tag-icon">{area.icon}</span>
            <span>{area.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
