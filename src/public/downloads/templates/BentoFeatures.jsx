import './templates.css';

const DEFAULT_FEATURES = [
  { title: 'Instant Performance', desc: 'Lightweight components built for fast load times and smooth 60fps interaction.', wide: true },
  { title: 'Responsive Grids', desc: 'Fluid layouts that adapt cleanly from widescreen monitors to mobile phones.' },
  { title: 'Accessible Controls', desc: 'Keyboard-friendly navigation, clean focus rings, and semantic markup.' },
  { title: 'Composable Sections', desc: 'Mix heroes, pricing tables, testimonials, and footers in minutes.', wide: true },
  { title: 'Theme Ready', desc: 'Swap CSS variables once to restyle every template instantly.' },
  { title: 'Zero Vendor Lock-in', desc: 'Plain React + CSS source code you fully own and customize.' }
];

export default function BentoFeatures({
  title = 'Everything you need to ship faster',
  subtitle = 'Interactive bento cards with subtle cursor-tracking highlight.',
  features = DEFAULT_FEATURES
}) {
  const onMove = e => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <section className="tpl-section">
      <div className="tpl-head">
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
      <div className="tpl-bento">
        {features.map(f => (
          <div key={f.title} className={`tpl-bento-card ${f.wide ? 'tpl-bento-wide' : ''}`} onMouseMove={onMove}>
            <h3 style={{ margin: '0 0 8px' }}>{f.title}</h3>
            <p style={{ margin: 0, color: '#94a3b8' }}>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
