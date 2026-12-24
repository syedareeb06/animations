import { useEffect, useRef } from 'react';
import './templates.css';

const ARCS = [
  { lat1: 28, lon1: 77, lat2: 51, lon2: 0 },     // Delhi -> London
  { lat1: 51, lon1: 0, lat2: 40, lon2: -74 },    // London -> NYC
  { lat1: 35, lon1: 139, lat2: 28, lon2: 77 },   // Tokyo -> Delhi
  { lat1: 40, lon1: -74, lat2: 37, lon2: -122 }, // NYC -> SF
  { lat1: 1, lon1: 103, lat2: 35, lon2: 139 }    // Singapore -> Tokyo
];

function toVec(lat, lon) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return [
    Math.sin(phi) * Math.cos(theta),
    Math.cos(phi),
    Math.sin(phi) * Math.sin(theta)
  ];
}

export default function GlobeDotCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const W = 320;
    const H = 260;
    canvas.width = W;
    canvas.height = H;
    const R = 96;
    const cx = W / 2;
    const cy = H / 2;

    // Pre-generate Fibonacci sphere points
    const pts = [];
    const N = 420;
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const rad = Math.sqrt(Math.max(0, 1 - y * y));
      const t = golden * i;
      pts.push([Math.cos(t) * rad, y, Math.sin(t) * rad]);
    }

    const arcVecs = ARCS.map(a => ({ a: toVec(a.lat1, a.lon1), b: toVec(a.lat2, a.lon2) }));
    let angle = 0;
    let raf;

    const rotY = (v, a) => [
      v[0] * Math.cos(a) - v[2] * Math.sin(a),
      v[1],
      v[0] * Math.sin(a) + v[2] * Math.cos(a)
    ];

    const render = () => {
      angle += 0.0055;
      ctx.clearRect(0, 0, W, H);

      // Soft halo
      const grad = ctx.createRadialGradient(cx, cy, R * 0.4, cx, cy, R * 1.18);
      grad.addColorStop(0, 'rgba(56, 189, 248, 0.14)');
      grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.18, 0, Math.PI * 2);
      ctx.fill();

      // Dotted globe
      for (const p of pts) {
        const r = rotY(p, angle);
        if (r[2] < -0.15) continue;
        const alpha = 0.18 + ((r[2] + 1) / 2) * 0.68;
        ctx.beginPath();
        ctx.arc(cx + r[0] * R, cy - r[1] * R, r[2] > 0.35 ? 1.8 : 1.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(148, 210, 255, ${alpha.toFixed(2)})`;
        ctx.fill();
      }

      // Arcing signal pulses between cities
      const pulse = (performance.now() * 0.00055) % 1;
      for (const { a, b } of arcVecs) {
        const ra = rotY(a, angle);
        const rb = rotY(b, angle);
        if (ra[2] < -0.1 && rb[2] < -0.1) continue;
        const x1 = cx + ra[0] * R;
        const y1 = cy - ra[1] * R;
        const x2 = cx + rb[0] * R;
        const y2 = cy - rb[1] * R;
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2 - Math.hypot(x2 - x1, y2 - y1) * 0.34;

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.quadraticCurveTo(mx, my, x2, y2);
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.38)';
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Moving dot along arc
        const t = pulse;
        const qx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
        const qy = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2;
        ctx.beginPath();
        ctx.arc(qx, qy, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#34d399';
        ctx.fill();

        // Endpoints
        ctx.beginPath();
        ctx.arc(x1, y1, 2.6, 0, Math.PI * 2);
        ctx.arc(x2, y2, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = '#38bdf8';
        ctx.fill();
      }

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="tpl-globe-stage">
      <canvas ref={canvasRef} className="tpl-globe-canvas" aria-label="Rotating dotted 3D globe with signal arcs" />
    </div>
  );
}
