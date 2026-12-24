import { useEffect, useState } from 'react';

export default function CodeViewerModal({ record, selected, onToggleSelect, onCopy, onDownload, onClose }) {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    setFiles([]);
    setActiveIdx(0);

    async function load() {
      try {
        if (record.kind === 'template') {
          const targets = [
            { name: `${record.name}.jsx`, url: `./downloads/templates/${record.name}.jsx` },
            { name: 'templates.css', url: './downloads/templates/templates.css' }
          ];
          const loaded = await Promise.all(
            targets.map(async t => {
              const res = await fetch(t.url);
              const content = res.ok ? await res.text() : `// Unable to load ${t.name}`;
              return { name: t.name, content };
            })
          );
          if (active) setFiles(loaded);
        } else if (record.kind === 'opensource') {
          if (record.remoteOnly && record.cliUrl) {
            const res = await fetch(record.cliUrl);
            if (!res.ok) throw new Error(`Upstream returned HTTP ${res.status}. Use Copy CLI to install.`);
            const data = await res.json();
            const loaded = (Array.isArray(data.files) ? data.files : [])
              .filter(f => typeof f.content === 'string' && f.path)
              .map(f => ({ name: f.path.split('/').pop(), content: f.content }));
            if (!loaded.length) throw new Error('No source files returned — use Copy CLI instead.');
            if (active) setFiles(loaded);
          } else {
            const list = record.files || [];
            const loaded = await Promise.all(
              list.map(async f => {
                const base = f.split('/').pop();
                const res = await fetch(`./downloads/opensource/${record.sourceId}/${base}`);
                const content = res.ok ? await res.text() : `// Unable to load ${base}`;
                return { name: base, content };
              })
            );
            if (active) setFiles(loaded);
          }
        }
      } catch (err) {
        if (active) setError(err?.message || 'Could not load source files (upstream CORS may block browser fetch). Use Copy CLI instead.');
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [record]);

  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const currentFile = files[activeIdx];
  const selKey = record.kind === 'opensource' ? `${record.sourceId}:${record.name}` : record.name;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={`Code for ${record.title || record.name}`} onClick={onClose}>
      <div className="modal-card modal-card-wide" onClick={e => e.stopPropagation()}>
        <header className="modal-header">
          <div>
            <h2>{record.title || record.name}</h2>
            <p>
              {record.kind === 'template'
                ? 'Original React + CSS Template (zero dependencies)'
                : `${record.sourceName || 'Open-Source'} component source`}
            </p>
          </div>
          <div className="modal-actions">
            {record.cliUrl && (
              <button
                type="button"
                className="btn-ghost"
                onClick={() => onCopy(`npx shadcn@latest add ${record.cliUrl}`, `Copied CLI command!`)}
              >
                Copy CLI
              </button>
            )}
            <button type="button" className="btn-ghost" onClick={() => onDownload(record)}>
              ⬇ Download
            </button>
            <button
              type="button"
              className={selected ? 'btn-selected' : 'btn-primary'}
              onClick={() => onToggleSelect(selKey)}
            >
              {selected ? '✓ Selected' : '+ Select'}
            </button>
            <button type="button" className="btn-close" aria-label="Close code viewer" onClick={onClose}>
              ×
            </button>
          </div>
        </header>

        <div className="modal-scroll-body">
          <div className="modal-code-panel" style={{ marginTop: 0 }}>
            {loading ? (
              <div className="preview-loading">Loading source files…</div>
            ) : error ? (
              <div className="preview-fallback" style={{ margin: 24 }}>
                <h4>Browser preview blocked</h4>
                <p>{error}</p>
                {record.cliUrl && (
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => onCopy(`npx shadcn@latest add ${record.cliUrl}`, 'Copied CLI install command!')}
                  >
                    Copy npx shadcn Command
                  </button>
                )}
              </div>
            ) : (
              <>
                <div className="modal-code-head">
                  <div className="modal-code-tabs">
                    {files.map((cf, idx) => (
                      <button
                        key={cf.name}
                        type="button"
                        className={`cat-pill ${activeIdx === idx ? 'active' : ''}`}
                        onClick={() => setActiveIdx(idx)}
                      >
                        {cf.name}
                      </button>
                    ))}
                  </div>
                  {currentFile && (
                    <button
                      type="button"
                      className="btn-primary btn-sm"
                      onClick={() => onCopy(currentFile.content, `Copied ${currentFile.name}!`)}
                    >
                      Copy {currentFile.name}
                    </button>
                  )}
                </div>
                <pre className="modal-code-pre" style={{ maxHeight: 520 }}>
                  <code>{currentFile?.content || ''}</code>
                </pre>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
