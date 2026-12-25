import { useState } from 'react';
import './templates.css';

const REGIONS = [
  { id: 'iad', name: 'US East', ms: 24, uptime: '99.99%' },
  { id: 'fra', name: 'EU Central', ms: 38, uptime: '99.98%' },
  { id: 'hnd', name: 'Tokyo', ms: 52, uptime: '99.97%' }
];

export default function GlassStatusCard() {
  const [regionId, setRegionId] = useState('iad');
  const region = REGIONS.find(r => r.id === regionId) || REGIONS[0];

  return (
    <div className="tpl-card tpl-gsc-card">
      <div className="tpl-vw-head">
        <span className="tpl-gsc-dot-row">
          <i className="tpl-gsc-dot" /> All Systems Operational
        </span>
        <div className="tpl-kb-tabs">
          {REGIONS.map(r => (
            <button key={r.id} type="button" className={`tpl-kb-tab ${regionId === r.id ? 'active' : ''}`} onClick={() => setRegionId(r.id)}>
              {r.name}
            </button>
          ))}
        </div>
      </div>
      <div className="tpl-gsc-metrics">
        <div>
          <span className="tpl-sm-label">Latency</span>
          <strong>{region.ms}ms</strong>
        </div>
        <div>
          <span className="tpl-sm-label">Uptime</span>
          <strong>{region.uptime}</strong>
        </div>
      </div>
    </div>
  );
}
