import './templates.css';

const DEFAULT_REVIEWS = [
  { name: 'Arun K.', role: 'Product Designer', quote: 'Clean sections saved us days of layout polishing and look crisp on mobile.' },
  { name: 'Meera S.', role: 'Founder', quote: 'Easy to customize colors and drop straight into our Vite storefront.' },
  { name: 'Vikram R.', role: 'Frontend Engineer', quote: 'Readable React code with zero bloated dependencies or lock-in.' }
];

export default function TestimonialsGrid({ reviews = DEFAULT_REVIEWS, title = 'Loved by builders' }) {
  return (
    <section className="tpl-section">
      <div className="tpl-head">
        <h2>{title}</h2>
      </div>
      <div className="tpl-grid-3">
        {reviews.map(r => (
          <div key={r.name} className="tpl-card">
            <p style={{ margin: '0 0 18px', color: '#e2e8f0', lineHeight: 1.65 }}>&ldquo;{r.quote}&rdquo;</p>
            <strong style={{ display: 'block' }}>{r.name}</strong>
            <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>{r.role}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
