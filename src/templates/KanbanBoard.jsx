import { useState } from 'react';
import './templates.css';

const COLS = [
  { key: 'todo', label: 'To Do' },
  { key: 'doing', label: 'In Progress' },
  { key: 'done', label: 'Done' }
];

const INITIAL_TASKS = [
  { id: 1, title: 'Design hero layout', priority: 'High', status: 'todo' },
  { id: 2, title: 'Wire up live charts', priority: 'Medium', status: 'doing' },
  { id: 3, title: 'Deploy Pages workflow', priority: 'Low', status: 'done' },
  { id: 4, title: 'Audit mobile spacing', priority: 'Medium', status: 'todo' }
];

export default function KanbanBoard({ initialTasks = INITIAL_TASKS }) {
  const [tasks, setTasks] = useState(initialTasks);
  const [draft, setDraft] = useState('');

  const addTask = e => {
    e.preventDefault();
    const title = draft.trim();
    if (!title) return;
    setTasks(prev => [
      { id: Date.now(), title, priority: 'Medium', status: 'todo' },
      ...prev
    ]);
    setDraft('');
  };

  const move = (id, dir) => {
    setTasks(prev =>
      prev.map(t => {
        if (t.id !== id) return t;
        const idx = COLS.findIndex(c => c.key === t.status);
        const next = Math.max(0, Math.min(COLS.length - 1, idx + dir));
        return { ...t, status: COLS[next].key };
      })
    );
  };

  return (
    <div className="tpl-card tpl-chart-card">
      <form className="tpl-kanban-add" onSubmit={addTask}>
        <input
          type="text"
          className="tpl-input"
          placeholder="Add a new task…"
          value={draft}
          onChange={e => setDraft(e.target.value)}
        />
        <button type="submit" className="tpl-btn tpl-btn-primary">
          + Add
        </button>
      </form>

      <div className="tpl-kanban-grid">
        {COLS.map((col, colIdx) => {
          const items = tasks.filter(t => t.status === col.key);
          return (
            <div key={col.key} className="tpl-kanban-col">
              <div className="tpl-kanban-head">
                <strong>{col.label}</strong>
                <span className="tpl-sidebar-badge">{items.length}</span>
              </div>
              <div className="tpl-kanban-list">
                {items.map(task => (
                  <div key={task.id} className="tpl-kanban-card">
                    <span className={`tpl-prio prio-${task.priority.toLowerCase()}`}>{task.priority}</span>
                    <p>{task.title}</p>
                    <div className="tpl-kanban-btns">
                      <button
                        type="button"
                        disabled={colIdx === 0}
                        onClick={() => move(task.id, -1)}
                        aria-label="Move left"
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        disabled={colIdx === COLS.length - 1}
                        onClick={() => move(task.id, 1)}
                        aria-label="Move right"
                      >
                        →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
