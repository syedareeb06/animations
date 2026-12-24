import { useState } from 'react';
import './templates.css';

const ACTIONS = [
  { id: 'share', label: 'Share', icon: '↗' },
  { id: 'like', label: 'Like', icon: '♥', count: 14 },
  { id: 'bookmark', label: 'Save', icon: '★' },
  { id: 'comment', label: 'Reply', icon: '✎', count: 3 }
];

export default function DockMagnifyBar() {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [note, setNote] = useState('Click any floating action');

  const trigger = act => {
    if (act.id === 'like') setLiked(l => !l);
    if (act.id === 'bookmark') setSaved(s => !s);
    setNote(`Triggered: ${act.label}`);
  };

  return (
    <div className="tpl-card tpl-actiondock-wrap">
      <div className="tpl-actiondock">
        {ACTIONS.map(act => {
          const active = (act.id === 'like' && liked) || (act.id === 'bookmark' && saved);
          const count = act.id === 'like' ? (act.count + (liked ? 1 : 0)) : act.count;
          return (
            <button
              key={act.id}
              type="button"
              className={`tpl-ad-btn ${active ? 'active' : ''}`}
              onClick={() => trigger(act)}
            >
              <span className="tpl-ad-ico">{act.icon}</span>
              <span>{act.label}</span>
              {count !== undefined && <small>{count}</small>}
            </button>
          );
        })}
      </div>
      <span className="tpl-chart-sub">{note}</span>
    </div>
  );
}
