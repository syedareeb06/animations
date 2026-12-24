import { useMemo, useState } from 'react';
import './templates.css';

const DEFAULT_COMMANDS = [
  { id: 'home', group: 'Navigate', label: 'Go to Dashboard', shortcut: 'G D', icon: '⌂' },
  { id: 'analytics', group: 'Navigate', label: 'Open Analytics', shortcut: 'G A', icon: '◔' },
  { id: 'settings', group: 'Navigate', label: 'Workspace Settings', shortcut: 'G S', icon: '⚙' },
  { id: 'new-doc', group: 'Actions', label: 'Create New Document', shortcut: '⌘ N', icon: '+' },
  { id: 'invite', group: 'Actions', label: 'Invite Team Member', shortcut: '⌘ I', icon: '⊕' },
  { id: 'export', group: 'Actions', label: 'Export Report (CSV)', shortcut: '⌘ E', icon: '↓' },
  { id: 'theme', group: 'Preferences', label: 'Toggle Compact Mode', shortcut: '⇧ C', icon: '◐' }
];

export default function CommandPalette({ commands = DEFAULT_COMMANDS, placeholder = 'Type a command or search…' }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [lastRun, setLastRun] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      c => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  const grouped = useMemo(() => {
    const map = new Map();
    filtered.forEach(item => {
      if (!map.has(item.group)) map.set(item.group, []);
      map.get(item.group).push(item);
    });
    return [...map.entries()];
  }, [filtered]);

  const runItem = item => {
    setLastRun(`Executed: ${item.label}`);
    window.setTimeout(() => setLastRun(''), 2200);
  };

  const handleKeyDown = e => {
    if (!filtered.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex(i => (i + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex(i => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      runItem(filtered[activeIndex] || filtered[0]);
    }
  };

  let flatIdx = -1;

  return (
    <div className="tpl-cmd-shell">
      <div className="tpl-cmd-input-row">
        <span className="tpl-cmd-search-ico" aria-hidden="true">⌘</span>
        <input
          type="text"
          className="tpl-cmd-input"
          placeholder={placeholder}
          value={query}
          onChange={e => {
            setQuery(e.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={handleKeyDown}
          aria-label="Command palette search"
        />
        <kbd className="tpl-kbd">ESC</kbd>
      </div>

      <div className="tpl-cmd-body" role="listbox" aria-label="Commands">
        {grouped.length === 0 ? (
          <div className="tpl-cmd-empty">No matching commands for &ldquo;{query}&rdquo;</div>
        ) : (
          grouped.map(([group, items]) => (
            <div key={group} className="tpl-cmd-group">
              <div className="tpl-cmd-group-label">{group}</div>
              {items.map(item => {
                flatIdx += 1;
                const currentIdx = flatIdx;
                const isActive = currentIdx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    className={`tpl-cmd-item ${isActive ? 'active' : ''}`}
                    onMouseEnter={() => setActiveIndex(currentIdx)}
                    onClick={() => runItem(item)}
                  >
                    <span className="tpl-cmd-ico" aria-hidden="true">{item.icon}</span>
                    <span className="tpl-cmd-label">{item.label}</span>
                    <kbd className="tpl-kbd">{item.shortcut}</kbd>
                  </button>
                );
              })}
            </div>
          ))
        )}
      </div>

      <div className="tpl-cmd-foot">
        <span>Use ↑ ↓ to navigate · Enter to run</span>
        {lastRun && <span className="tpl-cmd-toast">{lastRun}</span>}
      </div>
    </div>
  );
}
