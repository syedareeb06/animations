import { useState } from 'react';
import './templates.css';

const NOTES = [
  { id: 'v28', tag: 'Feature', ver: 'v2.8', title: 'Live component customizer', detail: 'Adjust scale, padding, radius, opacity, hue, and glow directly on every live card before downloading.' },
  { id: 'v27', tag: 'Perf', ver: 'v2.7', title: 'Split vendor chunks', detail: 'Three.js, Motion, and Lucide icons are split into cached chunks for faster initial page load.' },
  { id: 'v26', tag: 'Fix', ver: 'v2.6', title: 'Zero external image URLs', detail: 'All demo avatars and lightbox shots now load from bundled local assets with offline reliability.' }
];

export default function ReleaseNotesFeed() {
  const [filter, setFilter] = useState('All');
  const [openId, setOpenId] = useState('v28');

  const list = filter === 'All' ? NOTES : NOTES.filter(n => n.tag === filter);

  return (
    <div className="tpl-card tpl-rnf-card">
      <div className="tpl-vw-head">
        <strong style={{ fontSize: '0.88rem' }}>Release Notes</strong>
        <div className="tpl-mgb-modes">
          {['All', 'Feature', 'Perf', 'Fix'].map(t => (
            <button key={t} type="button" className={filter === t ? 'active' : ''} onClick={() => setFilter(t)}>{t}</button>
          ))}
        </div>
      </div>
      <div className="tpl-rnf-list">
        {list.map(n => {
          const open = openId === n.id;
          return (
            <button key={n.id} type="button" className={`tpl-rnf-item ${open ? 'open' : ''}`} onClick={() => setOpenId(open ? null : n.id)}>
              <div className="tpl-rnf-top">
                <span className={`tpl-rnf-tag tag-${n.tag.toLowerCase()}`}>{n.tag}</span>
                <strong>{n.title}</strong>
                <small>{n.ver}</small>
              </div>
              {open && <p>{n.detail}</p>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
