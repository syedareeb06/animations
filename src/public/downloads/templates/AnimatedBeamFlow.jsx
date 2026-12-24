import './templates.css';

export default function AnimatedBeamFlow() {
  return (
    <div className="tpl-card tpl-beamflow-stage">
      <svg viewBox="0 0 460 150" className="tpl-beamflow-svg" aria-hidden="true">
        <defs>
          <linearGradient id="tplBeamGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="1" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path className="tpl-bf-base" d="M 60 35 C 160 35, 160 75, 230 75" />
        <path className="tpl-bf-base" d="M 60 115 C 160 115, 160 75, 230 75" />
        <path className="tpl-bf-base" d="M 230 75 C 300 75, 300 35, 400 35" />
        <path className="tpl-bf-base" d="M 230 75 C 300 75, 300 115, 400 115" />

        <path className="tpl-bf-pulse" d="M 60 35 C 160 35, 160 75, 230 75" />
        <path className="tpl-bf-pulse d2" d="M 60 115 C 160 115, 160 75, 230 75" />
        <path className="tpl-bf-pulse d3" d="M 230 75 C 300 75, 300 35, 400 35" />
        <path className="tpl-bf-pulse d4" d="M 230 75 C 300 75, 300 115, 400 115" />
      </svg>

      <div className="tpl-bf-nodes">
        <div className="tpl-bf-col">
          <span className="tpl-bf-node">UI</span>
          <span className="tpl-bf-node">API</span>
        </div>
        <span className="tpl-bf-node hub">Core</span>
        <div className="tpl-bf-col">
          <span className="tpl-bf-node">Web</span>
          <span className="tpl-bf-node">App</span>
        </div>
      </div>
    </div>
  );
}
