import { Suspense, useEffect, useState } from 'react';
import ErrorBoundary from './ErrorBoundary.jsx';
import { resolveLiveOsDemo } from '../os-demos/index.jsx';
import { TEMPLATE_ITEMS } from './TemplatesView.jsx';

const DEFAULT_CFG = {
  scale: 1,
  padding: 20,
  radius: 14,
  opacity: 1,
  rotate: 0,
  hue: 0,
  blur: 0,
  tint: ''
};

export default function CodeViewerModal({ record, selected, onToggleSelect, onCopy, onDownload, onClose }) {
  const isLiveTemplate = record.kind === 'template';
  const liveOsDemo = record.kind === 'opensource' ? resolveLiveOsDemo(record.sourceId, record.name, record.files) : null;
  const liveTemplate = isLiveTemplate ? TEMPLATE_ITEMS.find(t => t.name === record.name) : null;
  const hasLive = Boolean(liveTemplate?.Component || liveOsDemo);

  const [tab, setTab] = useState(hasLive ? 'customize' : 'code');
  const [stageBg, setStageBg] = useState('dark');
  const [cfg, setCfg] = useState(DEFAULT_CFG);
  const [replayKey, setReplayKey] = useState(0);

  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    setTab(record.initialTab || (hasLive ? 'customize' : 'code'));
    setCfg(DEFAULT_CFG);
    setReplayKey(0);
    setFiles([]);
    setActiveIdx(0);
    setError('');
  }, [record, hasLive]);

  useEffect(() => {
    if (tab !== 'code' || files.length > 0) return;
    let active = true;
    setLoading(true);
    setError('');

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
            if (!res.ok) throw new Error(`Upstream returned HTTP ${res.status}. Auth-gated or unavailable.`);
            const data = await res.json();
            const loaded = (Array.isArray(data.files) ? data.files : [])
              .filter(f => typeof f.content === 'string' && f.path)
              .map(f => ({ name: f.path.split('/').pop(), content: f.content }));
            if (!loaded.length) throw new Error('No source files returned.');
            if (active) setFiles(loaded);
          } else {
            const PER_ITEM_SOURCES = new Set(['animate-ui', 'smoothui', 'bundui', 'kibo-ui']);
            const list = record.files || [];
            const loaded = await Promise.all(
              list.map(async f => {
                const base = f.split('/').pop();
                let res = null;
                if (PER_ITEM_SOURCES.has(record.sourceId)) {
                  const perItem = await fetch(`./downloads/opensource/${record.sourceId}/${record.name}/${base}`);
                  if (perItem.ok) res = perItem;
                }
                if (!res) res = await fetch(`./downloads/opensource/${record.sourceId}/${base}`);
                const content = res.ok ? await res.text() : `// Unable to load ${base}`;
                return { name: base, content };
              })
            );
            if (active) setFiles(loaded);
          }
        }
      } catch (err) {
        if (active) setError(err?.message || 'Could not load source files.');
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [tab, record, files.length]);

  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const currentFile = files[activeIdx];
  const selKey = record.kind === 'opensource' ? `${record.sourceId}:${record.name}` : record.name;

  const stageWrapStyle = {
    padding: `${cfg.padding}px`,
    borderRadius: `${cfg.radius}px`,
    opacity: cfg.opacity,
    transform: `scale(${cfg.scale}) rotate(${cfg.rotate}deg)`,
    filter: `${cfg.hue ? `hue-rotate(${cfg.hue}deg) ` : ''}${cfg.blur ? `blur(${cfg.blur}px)` : ''}`.trim() || undefined,
    boxShadow: cfg.tint ? `0 0 0 1px ${cfg.tint}66, 0 14px 40px ${cfg.tint}33` : undefined,
    transition: 'transform 0.16s ease, opacity 0.16s ease, filter 0.16s ease, border-radius 0.16s ease, padding 0.16s ease'
  };

  const wrapperCssSnippet = `style={${JSON.stringify({
    padding: `${cfg.padding}px`,
    borderRadius: `${cfg.radius}px`,
    opacity: cfg.opacity,
    transform: `scale(${cfg.scale}) rotate(${cfg.rotate}deg)`,
    ...(cfg.hue || cfg.blur ? { filter: `${cfg.hue ? `hue-rotate(${cfg.hue}deg) ` : ''}${cfg.blur ? `blur(${cfg.blur}px)` : ''}`.trim() } : {})
  })}}`;

  const setField = (k, v) => setCfg(prev => ({ ...prev, [k]: v }));

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={`Customize ${record.title || record.name}`} onClick={onClose}>
      <div className="modal-card modal-card-wide" onClick={e => e.stopPropagation()}>
        <header className="modal-header">
          <div>
            <h2>{record.title || record.name}</h2>
            <p>
              {record.kind === 'template'
                ? 'Original React + CSS Template (zero dependencies)'
                : `${record.sourceName || 'Open-Source'} component · Self-hosted`}
            </p>
          </div>
          <div className="modal-actions">
            {hasLive && (
              <button
                type="button"
                className={tab === 'customize' ? 'btn-selected' : 'btn-ghost'}
                onClick={() => setTab('customize')}
              >
                Customize
              </button>
            )}
            <button
              type="button"
              className={tab === 'code' ? 'btn-selected' : 'btn-ghost'}
              onClick={() => setTab('code')}
            >
              View / Copy Code
            </button>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => onCopy(record.name, `Copied "${record.name}"`)}
            >
              Copy Name
            </button>
            {onDownload && (
              <button
                type="button"
                className="btn-ghost"
                onClick={() => onDownload(record)}
              >
                ⬇ ZIP
              </button>
            )}
            <button
              type="button"
              className={selected ? 'btn-selected' : 'btn-primary'}
              onClick={() => onToggleSelect(selKey)}
            >
              {selected ? '✓ Selected' : '+ Select'}
            </button>
            <button type="button" className="btn-close" aria-label="Close" onClick={onClose}>×</button>
          </div>
        </header>

        {tab === 'customize' && hasLive ? (
          <div className="cust-modal-body">
            <div className="cust-stage-col">
              <div className="cust-stage-toolbar">
                <span className="muted" style={{ fontSize: '0.78rem' }}>Stage BG:</span>
                {['dark', 'light', 'checker'].map(bg => (
                  <button
                    key={bg}
                    type="button"
                    className={`cat-pill ${stageBg === bg ? 'active' : ''}`}
                    style={{ padding: '4px 10px', fontSize: '0.72rem', textTransform: 'capitalize' }}
                    onClick={() => setStageBg(bg)}
                  >
                    {bg}
                  </button>
                ))}
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ marginLeft: 'auto', padding: '4px 10px', fontSize: '0.74rem' }}
                  onClick={() => setReplayKey(k => k + 1)}
                >
                  ↻ Replay
                </button>
              </div>

              <div className={`cust-stage-box stage-${stageBg}`}>
                <div key={replayKey} className="cust-stage-inner" style={stageWrapStyle}>
                  <ErrorBoundary>
                    {liveTemplate ? (
                      <liveTemplate.Component />
                    ) : (
                      <Suspense fallback={<span className="muted">Loading live component…</span>}>
                        {(() => {
                          const Demo = liveOsDemo;
                          return <Demo />;
                        })()}
                      </Suspense>
                    )}
                  </ErrorBoundary>
                </div>
              </div>
            </div>

            <aside className="cust-controls-col">
              <div className="cust-controls-head">
                <strong>Customize</strong>
                <button type="button" className="btn-ghost" style={{ padding: '4px 9px', fontSize: '0.72rem' }} onClick={() => setCfg(DEFAULT_CFG)}>
                  Reset
                </button>
              </div>

              <label className="cust-field">
                <span>Scale <strong>{cfg.scale.toFixed(2)}×</strong></span>
                <input type="range" min={0.4} max={1.5} step={0.05} value={cfg.scale} onChange={e => setField('scale', Number(e.target.value))} />
              </label>

              <label className="cust-field">
                <span>Padding <strong>{cfg.padding}px</strong></span>
                <input type="range" min={0} max={48} step={2} value={cfg.padding} onChange={e => setField('padding', Number(e.target.value))} />
              </label>

              <label className="cust-field">
                <span>Border Radius <strong>{cfg.radius}px</strong></span>
                <input type="range" min={0} max={32} step={2} value={cfg.radius} onChange={e => setField('radius', Number(e.target.value))} />
              </label>

              <label className="cust-field">
                <span>Opacity <strong>{Math.round(cfg.opacity * 100)}%</strong></span>
                <input type="range" min={0.2} max={1} step={0.05} value={cfg.opacity} onChange={e => setField('opacity', Number(e.target.value))} />
              </label>

              <label className="cust-field">
                <span>Rotate <strong>{cfg.rotate}°</strong></span>
                <input type="range" min={-15} max={15} step={1} value={cfg.rotate} onChange={e => setField('rotate', Number(e.target.value))} />
              </label>

              <label className="cust-field">
                <span>Hue Shift <strong>{cfg.hue}°</strong></span>
                <input type="range" min={0} max={360} step={5} value={cfg.hue} onChange={e => setField('hue', Number(e.target.value))} />
              </label>

              <label className="cust-field">
                <span>Blur <strong>{cfg.blur}px</strong></span>
                <input type="range" min={0} max={6} step={0.5} value={cfg.blur} onChange={e => setField('blur', Number(e.target.value))} />
              </label>

              <label className="cust-field">
                <span>Glow Tint <strong>{cfg.tint || 'None'}</strong></span>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <input type="color" value={cfg.tint || '#38bdf8'} onChange={e => setField('tint', e.target.value)} />
                  {cfg.tint && (
                    <button type="button" className="btn-ghost" style={{ padding: '2px 8px', fontSize: '0.7rem' }} onClick={() => setField('tint', '')}>
                      Clear
                    </button>
                  )}
                </div>
              </label>

              <div className="cust-controls-foot">
                <button
                  type="button"
                  className="btn-primary"
                  style={{ width: '100%' }}
                  onClick={() => onCopy(wrapperCssSnippet, 'Copied wrapper style!')}
                >
                  Copy Wrapper Style
                </button>
                {record.kind === 'template' ? (
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ width: '100%' }}
                    onClick={() => onCopy(`import ${record.name} from './templates/${record.name}.jsx';`, `Copied import for ${record.name}!`)}
                  >
                    Copy Import
                  </button>
                ) : record.cliUrl ? (
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ width: '100%' }}
                    onClick={() => onCopy(`npx shadcn@latest add ${record.cliUrl}`, 'Copied CLI install!')}
                  >
                    Copy CLI Command
                  </button>
                ) : null}
              </div>
            </aside>
          </div>
        ) : (
          <div className="code-viewer-body">
            {loading ? (
              <div className="preview-fallback">
                <h4>Loading source code…</h4>
              </div>
            ) : error ? (
              <div className="preview-fallback">
                <h4>Source unavailable</h4>
                <p>{error}</p>
              </div>
            ) : files.length === 0 ? (
              <div className="preview-fallback">
                <h4>No source files found</h4>
              </div>
            ) : (
              <>
                <div className="code-viewer-tabs">
                  <div className="code-file-tabs">
                    {files.map((f, idx) => (
                      <button
                        key={`${f.name}-${idx}`}
                        type="button"
                        className={`cat-pill ${idx === activeIdx ? 'active' : ''}`}
                        onClick={() => setActiveIdx(idx)}
                      >
                        {f.name}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => onCopy(currentFile?.content || '', `Copied ${currentFile?.name}!`)}
                  >
                    Copy {currentFile?.name}
                  </button>
                </div>
                <pre className="code-viewer-pre">
                  <code>{currentFile?.content || ''}</code>
                </pre>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
