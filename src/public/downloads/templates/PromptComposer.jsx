import { useState } from 'react';
import './templates.css';

const MODES = ['Fast', 'Deep', 'Code'];

export default function PromptComposer() {
  const [text, setText] = useState('');
  const [mode, setMode] = useState('Code');
  const [attached, setAttached] = useState(['HeroSplit.jsx']);
  const [sent, setSent] = useState('');

  const handleSend = e => {
    e.preventDefault();
    if (!text.trim()) return;
    setSent(`Sent in ${mode} mode (${text.trim().length} chars)`);
    setText('');
    window.setTimeout(() => setSent(''), 2200);
  };

  return (
    <form className="tpl-card tpl-composer" onSubmit={handleSend}>
      {attached.length > 0 && (
        <div className="tpl-comp-files">
          {attached.map(f => (
            <span key={f} className="tpl-chip">
              {f}
              <button type="button" onClick={() => setAttached(prev => prev.filter(x => x !== f))}>×</button>
            </span>
          ))}
        </div>
      )}

      <textarea
        rows={3}
        className="tpl-comp-textarea"
        placeholder="Describe the animation, layout, or feature you want to build…"
        value={text}
        onChange={e => setText(e.target.value)}
      />

      <div className="tpl-comp-foot">
        <div className="tpl-segmented">
          {MODES.map(m => (
            <button key={m} type="button" className={mode === m ? 'active' : ''} onClick={() => setMode(m)}>
              {m}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="tpl-chart-sub" style={{ margin: 0 }}>{sent || `${text.length}/500`}</span>
          <button type="submit" className="tpl-btn tpl-btn-primary" style={{ padding: '7px 14px', fontSize: '0.82rem' }}>
            Send ↑
          </button>
        </div>
      </div>
    </form>
  );
}
