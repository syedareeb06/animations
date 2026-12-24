import { useEffect, useMemo, useState } from 'react';
import ErrorBoundary from './ErrorBoundary.jsx';
import CustomizePanel from './CustomizePanel.jsx';
import componentProps from '../data/componentProps.json';
import { getPreviewProps } from '../utils/previewProps.jsx';
import { isChunkLoadError, tryRecoverChunkError } from '../utils/chunkRecovery.js';

const modules = import.meta.glob('./reactbits/*.jsx');

const CATEGORY_TO_PATH = {
  'Text Animations': 'text-animations',
  'Animations': 'animations',
  'Micro Interactions': 'micro',
  'UI Components': 'components',
  'Backgrounds': 'backgrounds'
};

const toSlug = name =>
  name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .toLowerCase();

export default function PreviewModal({ item, selected, onToggleSelect, onClose, onCopy, onDownload }) {
  const [Comp, setComp] = useState(null);
  const [loadErr, setLoadErr] = useState('');
  const [overrides, setOverrides] = useState({});
  const [renderKey, setRenderKey] = useState(0);
  const [stageBg, setStageBg] = useState('dark');
  const [panelTab, setPanelTab] = useState('customize');
  const [codeFiles, setCodeFiles] = useState([]);
  const [codeLoading, setCodeLoading] = useState(false);
  const [activeFileIdx, setActiveFileIdx] = useState(0);

  const defs = componentProps[item.name] || [];
  const baseProps = useMemo(() => getPreviewProps(item.name, true), [item.name]);

  // Seed initial displayed values with baseProps overrides so sliders/colors reflect live preview accurately
  const initialValues = useMemo(() => {
    const out = {};
    for (const p of defs) {
      out[p.key] = baseProps[p.key] !== undefined ? baseProps[p.key] : p.def;
    }
    return out;
  }, [defs, baseProps]);

  const currentValues = { ...initialValues, ...overrides };
  const mergedProps = { ...baseProps, ...overrides };

  useEffect(() => {
    setOverrides({});
    setRenderKey(0);
    setPanelTab('customize');
    setCodeFiles([]);
    setActiveFileIdx(0);
    let active = true;
    setComp(null);
    setLoadErr('');
    const loader = modules[`./reactbits/${item.name}.jsx`];
    if (!loader) {
      setLoadErr('Module file not found.');
      return;
    }
    loader()
      .then(mod => {
        if (!active) return;
        const resolved = mod.default || Object.values(mod)[0];
        if (!resolved) setLoadErr('No default export found.');
        else setComp(() => resolved);
      })
      .catch(err => {
        if (!active) return;
        if (isChunkLoadError(err)) {
          if (!tryRecoverChunkError()) {
            setLoadErr('A newer version of the site was deployed. Please reload the page.');
          }
          return;
        }
        setLoadErr(err?.message || 'Failed to load component.');
      });
    return () => {
      active = false;
    };
  }, [item.name]);

  useEffect(() => {
    if (panelTab !== 'code' || codeFiles.length > 0) return;
    let active = true;
    setCodeLoading(true);
    const files = item.files || [];
    Promise.all(
      files.map(async f => {
        const base = f.split('/').pop();
        const res = await fetch(`./downloads/reactbits/${base}`);
        const text = res.ok ? await res.text() : `// Unable to load ${base}`;
        return { name: base, content: text };
      })
    )
      .then(loaded => {
        if (active) setCodeFiles(loaded);
      })
      .catch(() => {
        if (active) setCodeFiles([{ name: 'error.txt', content: '// Could not load source files.' }]);
      })
      .finally(() => {
        if (active) setCodeLoading(false);
      });
    return () => {
      active = false;
    };
  }, [panelTab, item.files, codeFiles.length]);

  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handlePropChange = (key, val) => {
    setOverrides(prev => ({ ...prev, [key]: val }));
  };

  const handleReset = () => {
    setOverrides({});
    setRenderKey(k => k + 1);
  };

  const handleCopyJsx = () => {
    const parts = Object.entries(overrides).map(([k, v]) => {
      if (typeof v === 'string') return `${k}="${v}"`;
      if (typeof v === 'boolean') return v ? k : `${k}={false}`;
      return `${k}={${JSON.stringify(v)}}`;
    });
    const jsx = parts.length ? `<${item.name} ${parts.join(' ')} />` : `<${item.name} />`;
    onCopy(jsx, `Copied JSX for ${item.name}!`);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={`Customize ${item.name}`} onClick={onClose}>
      <div className="modal-card modal-card-wide" onClick={e => e.stopPropagation()}>
        <header className="modal-header">
          <div>
            <h2>{item.name}</h2>
            <p>{item.description || 'React Bits live component preview'}</p>
          </div>
          <div className="modal-actions">
            {onDownload && (
              <button type="button" className="btn-ghost" onClick={() => onDownload(item)}>
                ⬇ Download
              </button>
            )}
            <button type="button" className="btn-ghost" onClick={() => onCopy(item.name, `Copied "${item.name}"`)}>
              Copy Name
            </button>
            <button
              type="button"
              className={selected ? 'btn-selected' : 'btn-primary'}
              onClick={() => onToggleSelect(item.name)}
            >
              {selected ? '✓ Selected' : '+ Select'}
            </button>
            <button type="button" className="btn-close" aria-label="Close preview" onClick={onClose}>
              ×
            </button>
          </div>
        </header>

        <div className="modal-scroll-body">
          <div className="modal-stage-toolbar">
            <div className="tpl-segmented" role="group" aria-label="Stage background">
              {['dark', 'light', 'checker'].map(bg => (
                <button
                  key={bg}
                  type="button"
                  className={stageBg === bg ? 'active' : ''}
                  onClick={() => setStageBg(bg)}
                >
                  {bg[0].toUpperCase() + bg.slice(1)}
                </button>
              ))}
            </div>
            <div className="tpl-segmented" role="tablist" aria-label="Inspector mode">
              <button
                type="button"
                role="tab"
                aria-selected={panelTab === 'customize'}
                className={panelTab === 'customize' ? 'active' : ''}
                onClick={() => setPanelTab('customize')}
              >
                Customize
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={panelTab === 'code'}
                className={panelTab === 'code' ? 'active' : ''}
                onClick={() => setPanelTab('code')}
              >
                View / Copy Code
              </button>
            </div>
          </div>

          <div className={`modal-stage modal-stage-${stageBg}`}>
            <ErrorBoundary key={`${item.name}-${renderKey}`}>
              {loadErr ? (
                <div className="preview-fallback">
                  <h4>Preview unavailable</h4>
                  <p>{loadErr}</p>
                  {loadErr.includes('reload') && (
                    <button type="button" className="btn-primary" onClick={() => window.location.reload()}>
                      Reload Page
                    </button>
                  )}
                </div>
              ) : !Comp ? (
                <div className="preview-loading">Loading {item.name}…</div>
              ) : (
                <div className={`preview-host ${item.name === 'GradualBlur' ? 'preview-host-blur' : ''}`}>
                  {item.name === 'GradualBlur' && (
                    <div className="blur-demo-scroller modal-blur-scroller" aria-hidden="true">
                      <div className="blur-demo-bar" />
                      <p>Scrollable content behind the progressive frosted blur edge.</p>
                      <p>Try adjusting Strength, Layers, Curve, and Height below.</p>
                      <div className="blur-demo-bar alt" />
                      <p>Smooth layered CSS backdrop filters soften edges gracefully without hard cutoffs.</p>
                      <div className="blur-demo-bar" />
                      <p>Scroll down inside this box to watch text dissolve smoothly into the blur.</p>
                      <div className="blur-demo-bar alt" />
                    </div>
                  )}
                  <Comp key={renderKey} {...mergedProps} />
                </div>
              )}
            </ErrorBoundary>
          </div>

          {panelTab === 'customize' ? (
            <CustomizePanel
              componentName={item.name}
              defs={defs}
              values={currentValues}
              onChange={handlePropChange}
              onReset={handleReset}
              onCopyJsx={handleCopyJsx}
            />
          ) : (
            <div className="modal-code-panel">
              {codeLoading ? (
                <div className="preview-loading">Loading source files…</div>
              ) : codeFiles.length === 0 ? (
                <div className="preview-loading">No source files found.</div>
              ) : (
                <>
                  <div className="modal-code-head">
                    <div className="modal-code-tabs">
                      {codeFiles.map((cf, idx) => (
                        <button
                          key={cf.name}
                          type="button"
                          className={`cat-pill ${activeFileIdx === idx ? 'active' : ''}`}
                          onClick={() => setActiveFileIdx(idx)}
                        >
                          {cf.name}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="btn-primary btn-sm"
                      onClick={() =>
                        onCopy(
                          codeFiles[activeFileIdx]?.content || '',
                          `Copied ${codeFiles[activeFileIdx]?.name}!`
                        )
                      }
                    >
                      Copy {codeFiles[activeFileIdx]?.name}
                    </button>
                  </div>
                  <pre className="modal-code-pre">
                    <code>{codeFiles[activeFileIdx]?.content}</code>
                  </pre>
                </>
              )}
            </div>
          )}
        </div>

        <footer className="modal-footer modal-footer-install">
          <div className="modal-install-row">
            <div className="modal-cli-group">
              <span className="modal-cli-label">shadcn</span>
              <code>npx shadcn@latest add @react-bits/{item.name}-JS-CSS</code>
              <button
                type="button"
                className="btn-ghost btn-sm"
                onClick={() => onCopy(`npx shadcn@latest add @react-bits/${item.name}-JS-CSS`, `Copied shadcn command for ${item.name}!`)}
              >
                Copy
              </button>
            </div>
            <div className="modal-cli-group">
              <span className="modal-cli-label">jsrepo</span>
              <code>npx jsrepo@latest add https://reactbits.dev/r/{item.name}-JS-CSS</code>
              <button
                type="button"
                className="btn-ghost btn-sm"
                onClick={() => onCopy(`npx jsrepo@latest add https://reactbits.dev/r/${item.name}-JS-CSS`, `Copied jsrepo command for ${item.name}!`)}
              >
                Copy
              </button>
            </div>
          </div>
          <div className="modal-meta-row">
            <div>
              <strong>Dependencies:</strong>{' '}
              {item.dependencies && item.dependencies.length > 0
                ? item.dependencies.map(d => <code key={d}>{d}</code>)
                : <span className="muted">None</span>}
            </div>
            <div>
              <strong>Files:</strong>{' '}
              {(item.files || []).map(f => <code key={f}>{f}</code>)}
            </div>
            <a
              className="btn-ghost btn-sm"
              href={`https://reactbits.dev/${CATEGORY_TO_PATH[item.category] || 'components'}/${toSlug(item.name)}`}
              target="_blank"
              rel="noreferrer"
            >
              Official Docs ↗
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
