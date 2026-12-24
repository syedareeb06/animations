import { useEffect, useState } from 'react';
import ErrorBoundary from './ErrorBoundary.jsx';
import { getPreviewProps } from '../utils/previewProps.jsx';

const modules = import.meta.glob('./reactbits/*.jsx');

export default function PreviewModal({ item, selected, onToggleSelect, onClose, onCopy }) {
  const [Comp, setComp] = useState(null);
  const [loadErr, setLoadErr] = useState('');

  useEffect(() => {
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
        if (active) setLoadErr(err?.message || 'Failed to load component.');
      });
    return () => {
      active = false;
    };
  }, [item.name]);

  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const props = getPreviewProps(item.name);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={`Preview ${item.name}`} onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()}>
        <header className="modal-header">
          <div>
            <h2>{item.name}</h2>
            <p>{item.description || 'React Bits live component preview'}</p>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-ghost" onClick={() => onCopy(item.name)}>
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

        <div className="modal-stage">
          <ErrorBoundary key={item.name}>
            {loadErr ? (
              <div className="preview-fallback">
                <h4>Preview unavailable</h4>
                <p>{loadErr}</p>
              </div>
            ) : !Comp ? (
              <div className="preview-loading">Loading {item.name}…</div>
            ) : (
              <div className="preview-host">
                <Comp {...props} />
              </div>
            )}
          </ErrorBoundary>
        </div>

        <footer className="modal-footer">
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
        </footer>
      </div>
    </div>
  );
}
