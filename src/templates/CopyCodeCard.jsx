import { useState } from 'react';
import './templates.css';

const CMDS = {
  npm: 'npm install gsap three ogl',
  pnpm: 'pnpm add gsap three ogl',
  bun: 'bun add gsap three ogl'
};

export default function CopyCodeCard() {
  const [pm, setPm] = useState('npm');
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard?.writeText(CMDS[pm]).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="tpl-card tpl-chart-card">
      <div className="tpl-chart-head">
        <div className="tpl-segmented">
          {Object.keys(CMDS).map(k => (
            <button key={k} type="button" className={pm === k ? 'active' : ''} onClick={() => setPm(k)}>
              {k}
            </button>
          ))}
        </div>
        <button type="button" className="tpl-link-btn" onClick={copy}>
          {copied ? '✓ Copied!' : 'Copy'}
        </button>
      </div>
      <div className="tpl-cmd-snippet">
        <code>$ {CMDS[pm]}</code>
      </div>
    </div>
  );
}
