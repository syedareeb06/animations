import './templates.css';

export default function HeroSplit({
  badge = 'New Release · v2.0',
  title = 'Build modern websites faster with clean motion.',
  subtitle = 'Production-ready React sections engineered for speed, clarity, and responsive layouts across every device.',
  primaryLabel = 'Get Started',
  secondaryLabel = 'View Demo',
  onPrimary,
  onSecondary,
  visual
}) {
  return (
    <section className="tpl-section">
      <div className="tpl-hero-grid">
        <div>
          <span className="tpl-badge">{badge}</span>
          <h1>{title}</h1>
          <p>{subtitle}</p>
          <div className="tpl-actions">
            <button type="button" className="tpl-btn tpl-btn-primary" onClick={onPrimary}>{primaryLabel}</button>
            <button type="button" className="tpl-btn tpl-btn-ghost" onClick={onSecondary}>{secondaryLabel}</button>
          </div>
        </div>
        <div className="tpl-card" style={{ minHeight: 320, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {visual || <div style={{ color: '#94a3b8', textAlign: 'center' }}>Drop any preview image, chart, or 3D visual here</div>}
        </div>
      </div>
    </section>
  );
}
