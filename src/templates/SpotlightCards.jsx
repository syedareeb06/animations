import './templates.css';

const DEFAULT_CARDS = [
  { title: 'Mouse Glow Border', desc: 'Radial spotlight tracks the pointer across card edges.' },
  { title: 'Zero Dependencies', desc: 'Built cleanly with CSS variables and inline pointer coords.' },
  { title: 'Drop-In Ready', desc: 'Copy once and restyle every accent color from :root.' }
];

export default function SpotlightCards({ cards = DEFAULT_CARDS }) {
  const handleMove = e => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div className="tpl-spot-grid">
      {cards.map(card => (
        <div key={card.title} className="tpl-spot-glow-card" onMouseMove={handleMove}>
          <div className="tpl-spot-glow-inner">
            <h4>{card.title}</h4>
            <p>{card.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
