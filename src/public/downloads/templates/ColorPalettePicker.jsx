import { useState } from 'react';
import './templates.css';

const SWATCHES = [
  { name: 'Sky', hex: '#38bdf8' },
  { name: 'Indigo', hex: '#818cf8' },
  { name: 'Emerald', hex: '#34d399' },
  { name: 'Amber', hex: '#fbbf24' },
  { name: 'Rose', hex: '#fb7185' }
];

export default function ColorPalettePicker() {
  const [active, setActive] = useState(SWATCHES[0]);
  const [copied, setCopied] = useState(false);

  const copyHex = () => {
    navigator.clipboard?.writeText(active.hex).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="tpl-card tpl-chart-card">
      <div className="tpl-chart-head">
        <span className="tpl-chart-eyebrow">Accent Theme Picker</span>
        <button type="button" className="tpl-link-btn" onClick={copyHex}>
          {copied ? `✓ Copied ${active.hex}` : active.hex}
        </button>
      </div>
      <div className="tpl-swatch-row">
        {SWATCHES.map(sw => (
          <button
            key={sw.hex}
            type="button"
            className={`tpl-swatch ${active.hex === sw.hex ? 'active' : ''}`}
            style={{ background: sw.hex }}
            onClick={() => setActive(sw)}
            title={sw.name}
            aria-label={sw.name}
          />
        ))}
      </div>
      <div className="tpl-swatch-preview" style={{ borderColor: active.hex }}>
        <span className="tpl-swatch-badge" style={{ background: active.hex }}>
          {active.name}
        </span>
        <p style={{ margin: 0, fontSize: '0.86rem', color: '#cbd5e1' }}>
          Live surface accent preview for cards, pills, and focus rings.
        </p>
      </div>
    </div>
  );
}
