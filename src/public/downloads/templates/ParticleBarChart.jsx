import { useEffect, useRef, useState } from 'react';
import './templates.css';

const DATASETS = {
  Q1: [42, 68, 55, 88, 72, 94],
  Q2: [61, 49, 78, 66, 91, 84]
};
const LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

export default function ParticleBarChart({ title = 'Dot-Matrix Bar Chart' }) {
  const [quarter, setQuarter] = useState('Q1');
  const [hovered, setHovered] = useState(null);
  const canvasRef = useRef(null);
  const values = DATASETS[quarter];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const W = 520;
    const H = 190;
    canvas.width = W;
    canvas.height = H;

    const cols = values.length;
    const slotW = W / cols;
    const barW = slotW * 0.56;
    const gap = 7;
    const maxDotsY = Math.floor((H - 28) / gap);
    const maxDotsX = Math.floor(barW / gap);

    let progress = 0;
    let raf;

    const render = () => {
      progress = Math.min(1, progress + 0.045);
      const eased = 1 - Math.pow(1 - progress, 3);
      ctx.clearRect(0, 0, W, H);

      for (let i = 0; i < cols; i++) {
        const cx = i * slotW + slotW / 2;
        const startX = cx - (maxDotsX * gap) / 2 + gap / 2;
        const targetRows = Math.round((values[i] / 100) * maxDotsY * eased);
        const isActive = hovered === i;

        for (let r = 0; r < maxDotsY; r++) {
          const y = H - 24 - r * gap;
          const lit = r < targetRows;
          for (let c = 0; c < maxDotsX; c++) {
            const x = startX + c * gap;
            ctx.beginPath();
            ctx.arc(x, y, lit ? (isActive ? 2.5 : 2.1) : 1.4, 0, Math.PI * 2);
            if (lit) {
              const t = r / Math.max(1, maxDotsY);
              ctx.fillStyle = isActive
                ? '#34d399'
                : t > 0.6
                ? '#38bdf8'
                : '#818cf8';
              ctx.globalAlpha = 0.92;
            } else {
              ctx.fillStyle = 'rgba(148, 163, 184, 0.14)';
              ctx.globalAlpha = 1;
            }
            ctx.fill();
          }
        }

        ctx.globalAlpha = 1;
        ctx.fillStyle = isActive ? '#f1f5f9' : '#94a3b8';
        ctx.font = '600 11px Inter, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(LABELS[i], cx, H - 6);
      }

      if (progress < 1) raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [values, hovered]);

  const handleMove = e => {
    const r = e.currentTarget.getBoundingClientRect();
    const rel = (e.clientX - r.left) / Math.max(1, r.width);
    const idx = Math.min(values.length - 1, Math.max(0, Math.floor(rel * values.length)));
    setHovered(idx);
  };

  return (
    <div className="tpl-card tpl-chart-card">
      <div className="tpl-chart-head">
        <div>
          <h3 className="tpl-chart-title">{title}</h3>
          <p className="tpl-chart-sub">
            {hovered !== null ? `${LABELS[hovered]}: ${values[hovered]}% capacity` : 'Original canvas dot-matrix chart — hover bars to inspect.'}
          </p>
        </div>
        <div className="tpl-segmented" role="tablist">
          {Object.keys(DATASETS).map(k => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={quarter === k}
              className={quarter === k ? 'active' : ''}
              onClick={() => setQuarter(k)}
            >
              {k}
            </button>
          ))}
        </div>
      </div>
      <canvas
        ref={canvasRef}
        className="tpl-dotbar-canvas"
        onMouseMove={handleMove}
        onMouseLeave={() => setHovered(null)}
      />
    </div>
  );
}
