import { useMemo, useState } from 'react';
import opensourceData from '../data/opensource.json';

export const OPENSOURCE_ITEMS = opensourceData.sources.flatMap(source =>
  (source.items || []).map(item => ({
    ...item,
    sourceId: source.id,
    sourceName: source.name,
    localPath: `C:\\Users\\Syed Areeb Affan\\animation\\opensource\\${source.id}\\`
  }))
);

const SOURCE_FILTERS = [
  { id: 'all', label: 'All Sources' },
  ...opensourceData.sources.map(s => ({ id: s.id, label: `${s.name} (${s.count})` }))
];

export default function OpenSourceView({ selected, onToggleSelect, onCopy, onDownload }) {
  const [sourceFilter, setSourceFilter] = useState('all');

  const items = useMemo(
    () => (sourceFilter === 'all' ? OPENSOURCE_ITEMS : OPENSOURCE_ITEMS.filter(i => i.sourceId === sourceFilter)),
    [sourceFilter]
  );

  return (
    <div className="os-wrap">
      <div className="tpl-gallery-filter">
        {SOURCE_FILTERS.map(f => (
          <button
            key={f.id}
            type="button"
            className={`cat-pill ${sourceFilter === f.id ? 'active' : ''}`}
            onClick={() => setSourceFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
        <span className="muted" style={{ marginLeft: 'auto', fontSize: '0.84rem' }}>
          Saved locally in <code>animation/opensource/</code> · {OPENSOURCE_ITEMS.length} free items
        </span>
      </div>

      <div className="os-grid">
        {items.map(item => {
          const selKey = `${item.sourceId}:${item.name}`;
          const isSel = selected.includes(selKey);
          const fileList = (item.files || []).join(', ');
          return (
            <article key={selKey} className={`item-card os-card ${isSel ? 'is-selected' : ''}`}>
              <div className="card-head">
                <div>
                  <h3>{item.title || item.name}</h3>
                  <p className="card-desc">{item.description || item.name}</p>
                </div>
                <span className="cat-badge">{item.sourceName}</span>
              </div>

              <div className="os-meta">
                <div><strong>Files:</strong> <code>{fileList || item.name}</code></div>
                <div>
                  <strong>Deps:</strong>{' '}
                  {item.dependencies && item.dependencies.length > 0
                    ? item.dependencies.map(d => <code key={d}>{d}</code>)
                    : <span className="muted">None</span>}
                </div>
              </div>

              <div className="card-actions">
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => onCopy(item.name, `Copied "${item.name}"`)}
                >
                  Copy Name
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => onCopy(`${item.localPath}${item.files?.[0] || item.name}`, `Copied local path!`)}
                >
                  Copy Path
                </button>
                <button
                  type="button"
                  className={isSel ? 'btn-selected flex-1' : 'btn-primary flex-1'}
                  onClick={() => onToggleSelect(selKey)}
                >
                  {isSel ? '✓ Selected' : '+ Select'}
                </button>
              </div>
              {onDownload && (
                <button
                  type="button"
                  className="btn-download-row"
                  onClick={() =>
                    onDownload({
                      kind: 'opensource',
                      name: item.name,
                      title: item.title,
                      sourceId: item.sourceId,
                      sourceName: item.sourceName,
                      files: item.files,
                      dependencies: item.dependencies
                    })
                  }
                >
                  ⬇ Download Files (.zip)
                </button>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
