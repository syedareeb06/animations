import { useEffect, useMemo, useState } from 'react';
import OpenSourceStage from './OpenSourceStage.jsx';

const PAGE_SIZE = 30;

export default function OpenSourceView({ data, loading, error, selected, onToggleSelect, onCopy, onDownload, onViewCode }) {
  const [sourceFilter, setSourceFilter] = useState('all');
  const [page, setPage] = useState(1);

  const sources = data?.sources || [];
  const allItems = useMemo(
    () =>
      sources.flatMap(source =>
        (source.items || []).map(item => ({
          ...item,
          sourceId: source.id,
          sourceName: source.name,
          localPath: `C:\\Users\\Syed Areeb Affan\\animation\\opensource\\${source.id}\\components\\`
        }))
      ),
    [sources]
  );

  const sourceFilters = useMemo(
    () => [
      { id: 'all', label: `All Sources (${allItems.length})` },
      ...sources.map(s => ({ id: s.id, label: `${s.name} (${s.count})` }))
    ],
    [sources, allItems.length]
  );

  useEffect(() => {
    setPage(1);
  }, [sourceFilter]);

  const items = useMemo(
    () => (sourceFilter === 'all' ? allItems : allItems.filter(i => i.sourceId === sourceFilter)),
    [sourceFilter, allItems]
  );

  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const visible = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return items.slice(start, start + PAGE_SIZE);
  }, [items, page]);

  if (loading) {
    return (
      <div className="preview-fallback" style={{ margin: '48px auto' }}>
        <h4>Loading Open-Source Catalog…</h4>
        <p>Fetching 5,660 free items across 18 registries.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="preview-fallback" style={{ margin: '48px auto' }}>
        <h4>Could not load catalog</h4>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="os-wrap">
      <div className="tpl-gallery-filter">
        {sourceFilters.map(f => (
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
          {allItems.length} free items across {sources.length} registries (local ZIP + live CLI)
        </span>
      </div>

      <div className="os-grid">
        {visible.map(item => {
          const selKey = `${item.sourceId}:${item.name}`;
          const isSel = selected.includes(selKey);
          const fileList = (item.files || []).join(', ');
          return (
            <article key={selKey} className={`item-card os-card ${isSel ? 'is-selected' : ''}`}>
              <OpenSourceStage item={item} />
              <div className="card-head">
                <div>
                  <h3>{item.title || item.name}</h3>
                  <p className="card-desc">{item.description || item.name}</p>
                </div>
                <span className="cat-badge">{item.sourceName}{item.remoteOnly ? ' · CLI' : ''}</span>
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
                {item.cliUrl ? (
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() => onCopy(`npx shadcn@latest add ${item.cliUrl}`, `Copied CLI install for ${item.name}!`)}
                  >
                    Copy CLI
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() => onCopy(`${item.localPath}${item.files?.[0] || item.name}`, 'Copied local path!')}
                  >
                    Copy Path
                  </button>
                )}
                {onViewCode && (
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() =>
                      onViewCode({
                        kind: 'opensource',
                        name: item.name,
                        title: item.title,
                        sourceId: item.sourceId,
                        sourceName: item.sourceName,
                        files: item.files,
                        dependencies: item.dependencies,
                        cliUrl: item.cliUrl,
                        remoteOnly: Boolean(item.remoteOnly)
                      })
                    }
                  >
                    View Code
                  </button>
                )}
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
                      dependencies: item.dependencies,
                      cliUrl: item.cliUrl,
                      remoteOnly: Boolean(item.remoteOnly)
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

      {totalPages > 1 && (
        <div className="pager pager-bottom">
          <button
            type="button"
            className="btn-ghost"
            disabled={page === 1}
            onClick={() => { setPage(p => Math.max(1, p - 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          >
            ← Prev Page
          </button>
          <span>Page {page} of {totalPages} ({items.length} items)</span>
          <button
            type="button"
            className="btn-ghost"
            disabled={page === totalPages}
            onClick={() => { setPage(p => Math.min(totalPages, p + 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          >
            Next Page →
          </button>
        </div>
      )}
    </div>
  );
}
