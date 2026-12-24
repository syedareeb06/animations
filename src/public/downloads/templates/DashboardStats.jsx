import './templates.css';

const DEFAULT_STATS = [
  { label: 'Active Users', value: '12,480', delta: '+18%' },
  { label: 'Conversion Rate', value: '4.6%', delta: '+0.8%' },
  { label: 'Monthly Revenue', value: '₹4.2L', delta: '+24%' },
  { label: 'Satisfaction', value: '4.9/5', delta: '+0.2' }
];

const DEFAULT_BARS = [38, 52, 46, 68, 61, 82, 74, 91, 79, 96, 84, 89];

export default function DashboardStats({ stats = DEFAULT_STATS, bars = DEFAULT_BARS, title = 'Performance Overview' }) {
  const max = Math.max(...bars, 1);

  return (
    <section className="tpl-section">
      <div className="tpl-grid-4">
        {stats.map(s => (
          <div key={s.label} className="tpl-card">
            <span style={{ color: '#94a3b8', fontSize: '0.86rem' }}>{s.label}</span>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 8 }}>
              <strong style={{ fontSize: '1.65rem' }}>{s.value}</strong>
              <span style={{ color: '#34d399', fontSize: '0.84rem', fontWeight: 700 }}>{s.delta}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="tpl-card" style={{ marginTop: 20 }}>
        <h3 style={{ margin: 0 }}>{title}</h3>
        <div className="tpl-bars">
          {bars.map((v, i) => (
            <div key={i} className="tpl-bar" style={{ height: `${Math.round((v / max) * 100)}%` }} title={`Period ${i + 1}: ${v}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
