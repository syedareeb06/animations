import { useState } from 'react';
import './templates.css';

export default function TiltCard3D({
  badge = 'Interactive 3D',
  title = 'Perspective Tilt Card',
  subtitle = 'Smooth rotateX / rotateY cursor tilt with dynamic glossy specular glare.'
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMove = e => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setTilt({
      rx: (0.5 - py) * 18,
      ry: (px - 0.5) * 20,
      gx: px * 100,
      gy: py * 100,
      active: true
    });
  };

  const reset = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  return (
    <div className="tpl-tilt-stage">
      <div
        className="tpl-tilt-card"
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={{
          transform: `perspective(820px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`
        }}
      >
        <div
          className="tpl-tilt-glare"
          style={{
            opacity: tilt.active ? 0.85 : 0,
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.22), transparent 58%)`
          }}
        />
        <span className="tpl-badge" style={{ marginBottom: 10 }}>{badge}</span>
        <h3>{title}</h3>
        <p>{subtitle}</p>
      </div>
    </div>
  );
}
