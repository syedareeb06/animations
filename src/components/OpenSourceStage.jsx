import { Suspense } from 'react';
import ErrorBoundary from './ErrorBoundary.jsx';
import { resolveLiveOsDemo } from '../os-demos/index.jsx';

function detectKind(item) {
  const s = `${item.name} ${item.title || ''} ${item.description || ''}`.toLowerCase();
  if (/aurora|beams|gradient|background|particles|stars|meteor|globe|noise|warp|dots|grid|ripple|waves|shader|snow|rain|firework/.test(s)) return 'bg';
  if (/text|typewriter|typing|scramble|shimmer|morph|blur-in|flip-word|marquee|headline|count|ticker|number|slot|split-flap|shadow-text/.test(s)) return 'text';
  if (/cursor|pointer|mouse|trail|lens|magnif|spotlight|hover|magnetic/.test(s)) return 'cursor';
  if (/chart|graph|spark|metric|kpi|gauge|ring|progress|stat|uptime|analytics|bar|radar|donut|heatmap/.test(s)) return 'chart';
  if (/button|toggle|switch|radio|checkbox|slider|dial|pill|badge/.test(s)) return 'button';
  if (/nav|dock|menu|sidebar|tab|breadcrumb|toolbar|header|command|palette|dropdown/.test(s)) return 'nav';
  if (/modal|dialog|drawer|popover|sheet|toast|notif|alert|tooltip/.test(s)) return 'modal';
  if (/phone|iphone|ipad|macbook|laptop|browser|android|safari|mockup|device/.test(s)) return 'device';
  if (/input|form|select|picker|calendar|otp|upload|dropzone|textarea|search|chip|tag|signature/.test(s)) return 'form';
  if (/ai|chat|agent|prompt|llm|model|stream|transcript|voice|think|message/.test(s)) return 'ai';
  return 'card';
}

export default function OpenSourceStage({ item }) {
  const DemoComp = resolveLiveOsDemo(item.sourceId, item.name, item.files);
  if (DemoComp) {
    return (
      <div className="os-live-stage">
        <span className="os-live-stage-badge">Live Source</span>
        <ErrorBoundary>
          <Suspense fallback={<span className="muted" style={{ fontSize: '0.8rem' }}>Loading live component…</span>}>
            <DemoComp />
          </Suspense>
        </ErrorBoundary>
      </div>
    );
  }

  const kind = detectKind(item);
  const label = (item.title || item.name).replace(/-/g, ' ');

  return (
    <div className={`os-stage os-kind-${kind}`}>
      {kind === 'bg' && (
        <div className="os-viz-bg" aria-hidden="true">
          <div className="os-orb a" />
          <div className="os-orb b" />
          <div className="os-grid-lines" />
        </div>
      )}

      {kind === 'text' && (
        <div className="os-viz-text" aria-hidden="true">
          <span>{label.slice(0, 18)}</span>
        </div>
      )}

      {kind === 'cursor' && (
        <div className="os-viz-cursor" aria-hidden="true">
          <div className="os-cursor-ring" />
          <div className="os-cursor-dot" />
        </div>
      )}

      {kind === 'chart' && (
        <div className="os-viz-chart" aria-hidden="true">
          {[38, 64, 48, 86, 72, 96, 60].map((h, i) => (
            <span key={i} style={{ height: `${h}%`, animationDelay: `${i * 0.12}s` }} />
          ))}
        </div>
      )}

      {kind === 'button' && (
        <div className="os-viz-btn" aria-hidden="true">
          <span>{label.slice(0, 16)}</span>
        </div>
      )}

      {kind === 'nav' && (
        <div className="os-viz-nav" aria-hidden="true">
          <i className="active" /><i /><i /><i />
        </div>
      )}

      {kind === 'modal' && (
        <div className="os-viz-modal" aria-hidden="true">
          <div className="os-viz-modal-bar" />
          <div className="os-viz-modal-line" />
          <div className="os-viz-modal-line short" />
        </div>
      )}

      {kind === 'device' && (
        <div className="os-viz-device" aria-hidden="true">
          <div className="os-viz-screen" />
        </div>
      )}

      {kind === 'form' && (
        <div className="os-viz-form" aria-hidden="true">
          <div className="os-viz-input" />
          <div className="os-viz-chips"><i /><i /><i /></div>
        </div>
      )}

      {kind === 'ai' && (
        <div className="os-viz-ai" aria-hidden="true">
          <span className="os-ai-orb" />
          <div className="os-ai-lines"><i /><i /></div>
        </div>
      )}

      {kind === 'card' && (
        <div className="os-viz-card" aria-hidden="true">
          <div className="os-viz-card-shine" />
          <strong>{label.slice(0, 16)}</strong>
          <small>{item.sourceName}</small>
        </div>
      )}
    </div>
  );
}
