import { useEffect, useRef } from 'react';
import './templates.css';

export default function CursorTrailCanvas({ accent = '#38bdf8', secondary = '#818cf8' }) {
  const canvasRef = useRef(null);
  const ptsRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let raf;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(r.width));
      canvas.height = Math.max(1, Math.floor(r.height));
    };
    resize();

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const pts = ptsRef.current;
      for (let i = pts.length - 1; i >= 0; i--) {
        const p = pts[i];
        p.life -= 0.024;
        p.x += p.vx;
        p.y += p.vy;
        if (p.life <= 0) {
          pts.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };

    const onResize = () => resize();
    window.addEventListener('resize', onResize);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const spawn = e => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const r = canvas.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    for (let i = 0; i < 3; i++) {
      ptsRef.current.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 1.4,
        vy: (Math.random() - 0.5) * 1.4 - 0.4,
        r: 4 + Math.random() * 5,
        life: 1,
        color: i % 2 === 0 ? accent : secondary
      });
    }
    if (ptsRef.current.length > 90) ptsRef.current.splice(0, ptsRef.current.length - 90);
  };

  return (
    <div className="tpl-trail-stage" onPointerMove={spawn}>
      <canvas ref={canvasRef} className="tpl-trail-canvas" aria-hidden="true" />
      <div className="tpl-trail-label">Move your cursor here to paint a glowing particle trail</div>
    </div>
  );
}
