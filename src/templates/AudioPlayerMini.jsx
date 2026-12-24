import { useEffect, useState } from 'react';
import './templates.css';

const TRACKS = [
  { title: 'Midnight Drift', artist: 'Synth Lab', duration: 194 },
  { title: 'Glass Horizon', artist: 'Lo-Fi Grid', duration: 162 }
];

function fmt(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export default function AudioPlayerMini() {
  const [trackIdx, setTrackIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [pos, setPos] = useState(42);
  const track = TRACKS[trackIdx];

  useEffect(() => {
    if (!playing) return undefined;
    const id = window.setInterval(() => {
      setPos(p => (p + 1 >= track.duration ? 0 : p + 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [playing, track.duration]);

  const pct = (pos / track.duration) * 100;

  return (
    <div className="tpl-card tpl-audio-card">
      <div className="tpl-audio-head">
        <div className={`tpl-audio-disc ${playing ? 'spin' : ''}`} aria-hidden="true">♪</div>
        <div className="tpl-audio-meta">
          <strong>{track.title}</strong>
          <small>{track.artist}</small>
        </div>
        <div className="tpl-audio-btns">
          <button type="button" onClick={() => { setTrackIdx(i => (i + 1) % TRACKS.length); setPos(0); }} aria-label="Next track">
            ⏭
          </button>
          <button type="button" className="play" onClick={() => setPlaying(p => !p)} aria-label={playing ? 'Pause' : 'Play'}>
            {playing ? '❚❚' : '▶'}
          </button>
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={track.duration}
        value={pos}
        onChange={e => setPos(Number(e.target.value))}
        className="tpl-audio-range"
        style={{ background: `linear-gradient(90deg, #38bdf8 ${pct}%, rgba(148,163,184,0.2) ${pct}%)` }}
        aria-label="Seek track"
      />
      <div className="tpl-audio-times">
        <span>{fmt(pos)}</span>
        <span>{fmt(track.duration)}</span>
      </div>
    </div>
  );
}
