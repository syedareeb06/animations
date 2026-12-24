import './templates.css';

export default function BorderBeamCard({
  badge = 'Live CSS Effect',
  title = 'Orbiting Border Beam',
  description = 'Smooth rotating conic-gradient beam sweeping continuously around the card border — pure CSS, zero libraries.'
}) {
  return (
    <div className="tpl-beam-card">
      <div className="tpl-beam-inner">
        <span className="tpl-badge" style={{ marginBottom: 10 }}>{badge}</span>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}
