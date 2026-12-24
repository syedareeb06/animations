import { useState } from 'react';
import './templates.css';

export default function PricingCalculator() {
  const [seats, setSeats] = useState(5);
  const [storage, setStorage] = useState(100);
  const [annual, setAnnual] = useState(true);

  const rawMonthly = seats * 8 + Math.round(storage / 25) * 4;
  const total = annual ? Math.round(rawMonthly * 0.8) : rawMonthly;

  return (
    <div className="tpl-card tpl-chart-card">
      <div className="tpl-chart-head">
        <div>
          <span className="tpl-chart-eyebrow">Estimate Monthly Cost</span>
          <div className="tpl-sp-price" style={{ marginTop: 4 }}>
            ${total}<span>/mo</span>
          </div>
        </div>
        <div className="tpl-segmented">
          <button type="button" className={!annual ? 'active' : ''} onClick={() => setAnnual(false)}>Monthly</button>
          <button type="button" className={annual ? 'active' : ''} onClick={() => setAnnual(true)}>Annual -20%</button>
        </div>
      </div>

      <label className="tpl-calc-row">
        <div><span>Team Seats</span><strong>{seats}</strong></div>
        <input type="range" min={1} max={30} value={seats} onChange={e => setSeats(Number(e.target.value))} />
      </label>

      <label className="tpl-calc-row">
        <div><span>Cloud Storage</span><strong>{storage} GB</strong></div>
        <input type="range" min={25} max={500} step={25} value={storage} onChange={e => setStorage(Number(e.target.value))} />
      </label>
    </div>
  );
}
