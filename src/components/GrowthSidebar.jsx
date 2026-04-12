import { GROWTH_JOURNEY } from '../data';
import './GrowthSidebar.css';

export default function GrowthSidebar({ selectedModule, onSelectModule, onGoHome }) {
  let activeIndex = 0;
  if (selectedModule !== null) activeIndex = selectedModule + 1;
  if (selectedModule === 2) activeIndex = 4;

  return (
    <aside className="growth-sidebar">
      <div className="gs-title">Groeiverhaal</div>
      <div className="gs-timeline">
        {GROWTH_JOURNEY.map((step, i) => (
          <div
            key={i}
            className={`gs-step ${i === activeIndex ? 'active' : ''} ${i < activeIndex ? 'completed' : ''}`}
            onClick={() => step.module === 0 ? onGoHome() : onSelectModule(step.module - 1)}
          >
            <div className="gs-phase">{step.phase}</div>
            <div className="gs-label">{step.label}</div>
            <div className="gs-desc">{step.description}</div>
          </div>
        ))}
      </div>
    </aside>
  );
}
