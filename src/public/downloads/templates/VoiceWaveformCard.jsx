import { useEffect, useState } from 'react';
import './templates.css';

const BAR_COUNT = 28;
const PRESETS = ['Calm', 'Energetic', 'Pulse'];

export default function VoiceWaveformCard() {
  const [active, setActive] = useState(true);
  const [preset, setPreset] = useState('Energetic');
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!active) return;
    const speed = preset === 'Pulse' ? 140 : preset === 'Energetic' ? 180 : 320;
    const id = setInterval(() => setTick(t => t + 1), speed);
    return () => clearInterval(id);
  }, [active, preset]);

  return (
    <div className="tpl-card tpl-vw-card">
      <div className="tpl-vw-head">
        <div>
          <h4 style={{ margin: 0 }}>Voice Waveform</h4>
          <span className="tpl-dt-muted" style={{ fontSize: '0.78rem' }}>
            {active ? `Listening · ${preset}` : 'Paused'}
          </span>
        </div>
        <div className="tpl-kb-tabs">
          {PRESETS.map(p => (
            <button key={p} type="button" className={`tpl-kb-tab ${preset === p ? 'active' : ''}`} onClick={() => setPreset(p)}>
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="tpl-vw-bars" aria-hidden="true">
        {Array.from({ length: BAR_COUNT }).map((_, i) => {
          const wave = Math.abs(Math.sin((i + tick * 0.8) * (preset === 'Pulse' ? 0.65 : 0.42)));
          const base = preset === 'Calm' ? 16 : preset === 'Pulse' ? 10 : 14;
          const amp = preset === 'Calm' ? 38 : preset === 'Pulse' ? 78 : 66;
          const h = active ? Math.round(base + wave * amp) : 14;
          return <span key={i} className="tpl-vw-bar" style={{ height: `${h}%` }} />;
        })}
      </div>

      <div className="tpl-vw-foot">
        <button type="button" className="tpl-btn-sm" onClick={() => setActive(v => !v)}>
          {active ? 'Pause Mic' : 'Resume Mic'}
        </button>
        <span className="tpl-dt-muted" style={{ fontSize: '0.74rem' }}>00:{String(tick % 60).padStart(2, '0')}</span>
      </div>
    </div>
  );
}
