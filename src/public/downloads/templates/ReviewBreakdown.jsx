import { useState } from 'react';
import './templates.css';

const BREAKDOWN = [
  { stars: 5, pct: 74, count: 312 },
  { stars: 4, pct: 16, count: 68 },
  { stars: 3, pct: 6, count: 25 },
  { stars: 2, pct: 3, count: 12 },
  { stars: 1, pct: 1, count: 5 }
];

export default function ReviewBreakdown({ rating = 4.8, totalReviews = 422 }) {
  const [selectedStar, setSelectedStar] = useState(null);

  return (
    <div className="tpl-card tpl-rev-card">
      <div className="tpl-rev-summary">
        <strong>{rating.toFixed(1)}</strong>
        <div className="tpl-rev-stars" aria-label={`${rating} out of 5 stars`}>★★★★★</div>
        <small>{totalReviews} verified reviews</small>
        {selectedStar && (
          <button type="button" className="tpl-link-btn" onClick={() => setSelectedStar(null)}>
            Clear filter ({selectedStar}★)
          </button>
        )}
      </div>

      <div className="tpl-rev-bars">
        {BREAKDOWN.map(row => {
          const active = selectedStar === row.stars;
          return (
            <button
              key={row.stars}
              type="button"
              className={`tpl-rev-row ${active ? 'active' : ''}`}
              onClick={() => setSelectedStar(prev => (prev === row.stars ? null : row.stars))}
            >
              <span className="tpl-rev-label">{row.stars}★</span>
              <span className="tpl-rev-track">
                <span className="tpl-rev-fill" style={{ width: `${row.pct}%` }} />
              </span>
              <span className="tpl-rev-count">{row.count}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
