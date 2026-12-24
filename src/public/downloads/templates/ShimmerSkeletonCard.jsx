import { useState } from 'react';
import './templates.css';

export default function ShimmerSkeletonCard() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="tpl-card tpl-chart-card">
      <div className="tpl-chart-head">
        <span className="tpl-chart-eyebrow">{loading ? 'Loading State' : 'Loaded State'}</span>
        <button type="button" className="tpl-link-btn" onClick={() => setLoading(l => !l)}>
          {loading ? 'Show Content →' : 'Show Skeleton'}
        </button>
      </div>

      {loading ? (
        <div className="tpl-skel-card" aria-busy="true">
          <div className="tpl-skel-row">
            <div className="tpl-skel tpl-skel-avatar" />
            <div className="tpl-skel-col">
              <div className="tpl-skel tpl-skel-line" />
              <div className="tpl-skel tpl-skel-line short" />
            </div>
          </div>
          <div className="tpl-skel tpl-skel-block" />
        </div>
      ) : (
        <div className="tpl-skel-loaded">
          <div className="tpl-skel-row">
            <div className="tpl-skel-ava-real">SR</div>
            <div>
              <strong>Syed Areeb</strong>
              <small>Frontend &amp; Motion Builder</small>
            </div>
          </div>
          <p>Smooth diagonal shimmer skeleton transitions cleanly into live content with zero layout shift.</p>
        </div>
      )}
    </div>
  );
}
