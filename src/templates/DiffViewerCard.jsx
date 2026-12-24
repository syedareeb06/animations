import { useState } from 'react';
import './templates.css';

const LINES = [
  { n: 1, type: 'ctx', code: "const theme = 'dark';" },
  { n: 2, type: 'del', code: "const timeout = 1200;" },
  { n: 3, type: 'add', code: "const timeout = 450;" },
  { n: 4, type: 'ctx', code: "export function launch() {" },
  { n: 5, type: 'del', code: "  return renderPlain();" },
  { n: 6, type: 'add', code: "  return renderAnimated({ fps: 60 });" },
  { n: 7, type: 'ctx', code: "}" }
];

export default function DiffViewerCard() {
  const [copied, setCopied] = useState(false);

  const patched = LINES.filter(l => l.type !== 'del').map(l => l.code).join('\n');

  const copy = () => {
    navigator.clipboard?.writeText(patched).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="tpl-card tpl-diff-card">
      <div className="tpl-diff-head">
        <code>config.js</code>
        <button type="button" className="tpl-link-btn" onClick={copy}>
          {copied ? '✓ Copied patched' : 'Copy patched'}
        </button>
      </div>
      <div className="tpl-diff-body">
        {LINES.map(l => (
          <div key={l.n} className={`tpl-diff-line type-${l.type}`}>
            <span className="tpl-diff-num">{l.n}</span>
            <span className="tpl-diff-sign">{l.type === 'add' ? '+' : l.type === 'del' ? '−' : ' '}</span>
            <code>{l.code}</code>
          </div>
        ))}
      </div>
    </div>
  );
}
