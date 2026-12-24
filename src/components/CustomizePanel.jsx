export default function CustomizePanel({ componentName, defs, values, onChange, onReset, onCopyJsx }) {
  if (!defs || defs.length === 0) {
    return (
      <div className="customize-panel">
        <div className="customize-head">
          <h3>Customize</h3>
          <span className="muted" style={{ fontSize: '0.82rem' }}>No primitive editable props detected for {componentName}.</span>
        </div>
      </div>
    );
  }

  const formatLabel = key =>
    key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, s => s.toUpperCase())
      .trim();

  return (
    <div className="customize-panel">
      <div className="customize-head">
        <h3>Customize</h3>
        <div className="customize-head-actions">
          <button type="button" className="btn-ghost btn-sm" onClick={onCopyJsx}>
            Copy JSX
          </button>
          <button type="button" className="btn-ghost btn-sm" onClick={onReset}>
            ↻ Reset
          </button>
        </div>
      </div>

      <div className="customize-grid">
        {defs.map(prop => {
          const val = values[prop.key] !== undefined ? values[prop.key] : prop.def;

          if (prop.type === 'number') {
            return (
              <label key={prop.key} className="ctrl-box ctrl-slider">
                <span className="ctrl-label">{formatLabel(prop.key)}</span>
                <input
                  type="range"
                  min={prop.min}
                  max={prop.max}
                  step={prop.step}
                  value={Number(val)}
                  onChange={e => onChange(prop.key, Number(e.target.value))}
                />
                <span className="ctrl-val">
                  {Number(val).toFixed(prop.step < 1 ? 2 : 0)}
                </span>
              </label>
            );
          }

          if (prop.type === 'color') {
            const hex = typeof val === 'string' && /^#[0-9a-fA-F]{6}$/.test(val) ? val : prop.def;
            return (
              <label key={prop.key} className="ctrl-box ctrl-color">
                <span className="ctrl-label">{formatLabel(prop.key)}</span>
                <span className="ctrl-color-right">
                  <span className="ctrl-hex">{hex.toUpperCase()}</span>
                  <input
                    type="color"
                    value={hex}
                    onChange={e => onChange(prop.key, e.target.value)}
                  />
                </span>
              </label>
            );
          }

          if (prop.type === 'boolean') {
            const checked = Boolean(val);
            return (
              <label key={prop.key} className="ctrl-box ctrl-toggle">
                <span className="ctrl-label">{formatLabel(prop.key)}</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={checked}
                  className={`rb-switch ${checked ? 'on' : ''}`}
                  onClick={() => onChange(prop.key, !checked)}
                >
                  <span className="rb-switch-thumb" />
                </button>
              </label>
            );
          }

          return (
            <label key={prop.key} className="ctrl-box ctrl-text">
              <span className="ctrl-label">{formatLabel(prop.key)}</span>
              <input
                type="text"
                value={String(val)}
                onChange={e => onChange(prop.key, e.target.value)}
              />
            </label>
          );
        })}
      </div>
    </div>
  );
}
