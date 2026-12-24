import './templates.css';

const METEORS = [
  { left: '12%', delay: '0s', dur: '2.8s' },
  { left: '32%', delay: '0.9s', dur: '3.4s' },
  { left: '54%', delay: '0.4s', dur: '2.6s' },
  { left: '72%', delay: '1.6s', dur: '3.1s' },
  { left: '88%', delay: '0.7s', dur: '2.9s' },
  { left: '44%', delay: '2.1s', dur: '3.5s' }
];

export default function MeteorsCard({
  title = 'Meteor Shower Card',
  description = 'Glowing diagonal meteor streaks sweeping smoothly across a cosmic dark surface.'
}) {
  return (
    <div className="tpl-meteor-card">
      {METEORS.map((m, i) => (
        <span
          key={i}
          className="tpl-meteor"
          style={{ left: m.left, animationDelay: m.delay, animationDuration: m.dur }}
          aria-hidden="true"
        />
      ))}
      <div className="tpl-meteor-body">
        <span className="tpl-badge" style={{ marginBottom: 8 }}>Ambient FX</span>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}
