import { useState } from 'react';
import './templates.css';

const DEFAULT_RELEASES = [
  {
    version: 'v2.4.0',
    date: 'Dec 2026',
    type: 'Feature',
    title: 'Interactive Charts & KPI Cards',
    summary: 'Added zero-dependency animated bar charts, area sparklines, and radial progress rings.'
  },
  {
    version: 'v2.3.1',
    date: 'Nov 2026',
    type: 'Perf',
    title: 'Lazy WebGL Context Budgeting',
    summary: 'Cut off-screen GPU usage by unmounting shaders outside the viewport intersection zone.'
  },
  {
    version: 'v2.3.0',
    date: 'Nov 2026',
    type: 'Feature',
    title: 'Live Customize Prop Panel',
    summary: 'Tweaking colors, sliders, and toggles now updates previews instantaneously with JSX copy.'
  },
  {
    version: 'v2.2.4',
    date: 'Oct 2026',
    type: 'Fix',
    title: 'Chunk Recovery on Hot Deploys',
    summary: 'Added automatic stale-asset detection so open tabs reload seamlessly after updates.'
  }
];

const TYPES = ['All', 'Feature', 'Perf', 'Fix'];

export default function ChangelogTimeline({ releases = DEFAULT_RELEASES }) {
  const [filter, setFilter] = useState('All');

  const visible = filter === 'All' ? releases : releases.filter(r => r.type === filter);

  return (
    <div className="tpl-card tpl-chart-card">
      <div className="tpl-chart-head">
        <div>
          <h3 className="tpl-chart-title">Changelog</h3>
          <p className="tpl-chart-sub">Latest updates, performance wins, and fixes.</p>
        </div>
        <div className="tpl-segmented" role="tablist" aria-label="Filter releases">
          {TYPES.map(t => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={filter === t}
              className={filter === t ? 'active' : ''}
              onClick={() => setFilter(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <ol className="tpl-timeline">
        {visible.map(rel => (
          <li key={rel.version} className="tpl-tl-item">
            <span className={`tpl-tl-dot type-${rel.type.toLowerCase()}`} aria-hidden="true" />
            <div className="tpl-tl-content">
              <div className="tpl-tl-meta">
                <code>{rel.version}</code>
                <span className={`tpl-tl-tag type-${rel.type.toLowerCase()}`}>{rel.type}</span>
                <span className="tpl-tl-date">{rel.date}</span>
              </div>
              <h4>{rel.title}</h4>
              <p>{rel.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
