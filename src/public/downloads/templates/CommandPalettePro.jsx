import { useMemo, useState } from 'react';
import './templates.css';

const COMMANDS = [
  { id: 'open', group: 'Actions', label: 'Open Live Preview', key: 'Enter' },
  { id: 'zip', group: 'Actions', label: 'Download Selected ZIP', key: 'Ctrl+D' },
  { id: 'copy', group: 'Actions', label: 'Copy Import Snippet', key: 'Ctrl+C' },
  { id: 'text', group: 'Navigate', label: 'Jump to Text Animations', key: 'G T' },
  { id: 'bg', group: 'Navigate', label: 'Jump to Backgrounds', key: 'G B' },
  { id: 'ai', group: 'Navigate', label: 'Jump to AI & Agents', key: 'G A' }
];

export default function CommandPalettePro() {
  const [query, setQuery] = useState('');
  const [picked, setPicked] = useState('Open Live Preview');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMMANDS;
    return COMMANDS.filter(c => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="tpl-card tpl-cp-card">
      <div className="tpl-cp-input-row">
        <span className="tpl-dt-muted">⌘</span>
        <input
          type="search"
          className="tpl-cp-input"
          placeholder="Type a command..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </div>
      <div className="tpl-cp-list">
        {filtered.map(cmd => (
          <button
            key={cmd.id}
            type="button"
            className={`tpl-cp-item ${picked === cmd.label ? 'active' : ''}`}
            onClick={() => setPicked(cmd.label)}
          >
            <span>
              <small className="tpl-dt-muted">{cmd.group} · </small>
              {cmd.label}
            </span>
            <kbd className="tpl-kbd">{cmd.key}</kbd>
          </button>
        ))}
      </div>
      <div className="tpl-kb-foot">Last executed: <strong>{picked}</strong></div>
    </div>
  );
}
