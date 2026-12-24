import './templates.css';

export default function AuroraTextEffect({
  text = 'Fluid Aurora Motion',
  sub = 'Animated multi-stop spectral gradient text flowing continuously at 60fps.'
}) {
  return (
    <div className="tpl-aurora-stage">
      <h2 className="tpl-aurora-title">{text}</h2>
      <p className="tpl-chart-sub">{sub}</p>
    </div>
  );
}
