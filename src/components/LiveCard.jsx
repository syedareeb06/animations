import { useEffect, useRef, useState } from 'react';
import ErrorBoundary from './ErrorBoundary.jsx';
import { getPreviewProps } from '../utils/previewProps.jsx';
import { isChunkLoadError, tryRecoverChunkError } from '../utils/chunkRecovery.js';
import { WEBGL_COMPONENTS } from '../utils/webglList.js';

const SCALED_CARDS = new Set([
  'ReflectiveCard',
  'DecayCard',
  'Shredder',
  'ProfileCard',
  'PaperCrumple'
]);

const modules = import.meta.glob('./reactbits/*.jsx');

// Components that take over the entire page cursor / viewport or require a 3D .glb file
const GLOBAL_OVERLAY_ONLY = new Set([
  'TargetCursor',
  'BlobCursor',
  'Crosshair',
  'SplashCursor',
  'GhostCursor',
  'GlowCursor',
  'SwarmCursor',
  'Lanyard',
  'StaggeredMenu'
]);

const FULL_BLEED_SET = new Set([
  'PaperCrumple',
  'GridDistortion',
  'PatternWaves',
  'ShapeWaves',
  'AeroShards',
  'RippleDistortion',
  'DitherVeil',
  'HalftoneReveal',
  'PixelSwap',
  'PixelTransition',
  'ShapeBlur',
  'Noise',
  'Ribbons',
  'MetaBalls',
  'PixelTrail',
  'ScrollExpand',
  'FocusLens',
  'CursorGrid',
  'LiquidDrag',
  'GradualBlur',
  'MagicBento',
  'FlexCarousel',
  'CircularCarousel',
  'CircularGallery',
  'DomeGallery',
  'InfiniteMenu',
  'InfiniteSpiral',
  'BubbleMenu',
  'ScrollStack',
  'MorphSlider',
  'DriftWall',
  'DepthCarousel',
  'AccordionGallery',
  'ChromaGrid',
  'ModelViewer',
  'Antigravity',
  'NeonText'
]);

export default function LiveCard({ item, isBackground, paused = false, selected, onToggleSelect, onExpand, onCopy, onDownload }) {
  const hostRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [Comp, setComp] = useState(null);
  const [err, setErr] = useState('');
  const isOverlayOnly = GLOBAL_OVERLAY_ONLY.has(item.name);
  const isWebGL = WEBGL_COMPONENTS.has(item.name);
  const isFullBleed = isBackground || FULL_BLEED_SET.has(item.name);
  const isScaled = SCALED_CARDS.has(item.name);

  useEffect(() => {
    if (isOverlayOnly) return;
    const el = hostRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        } else if (isBackground || isWebGL) {
          // Immediately free GPU WebGL contexts when card leaves viewport
          setInView(false);
        }
      },
      { rootMargin: isWebGL ? '60px' : '220px', threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isBackground, isWebGL, isOverlayOnly]);

  useEffect(() => {
    if (!inView || isOverlayOnly || Comp || err) return;
    let active = true;
    const loader = modules[`./reactbits/${item.name}.jsx`];
    if (!loader) {
      setErr('File not found');
      return;
    }
    loader()
      .then(mod => {
        if (!active) return;
        const resolved = mod.default || Object.values(mod)[0];
        if (!resolved) setErr('No default export');
        else setComp(() => resolved);
      })
      .catch(e => {
        if (!active) return;
        if (isChunkLoadError(e)) {
          if (!tryRecoverChunkError()) {
            setErr('New version deployed. Reload the page to load this preview.');
          }
          return;
        }
        setErr(e?.message || 'Load failed');
      });
    return () => {
      active = false;
    };
  }, [inView, isOverlayOnly, item.name, Comp, err]);

  const props = getPreviewProps(item.name);

  return (
    <article className={`item-card live-item-card ${selected ? 'is-selected' : ''}`}>
      <div
        ref={hostRef}
        className={`live-stage ${isBackground ? 'live-stage-bg' : ''}`}
      >
        {isOverlayOnly ? (
          <div className="live-overlay-note">
            <span className="overlay-pill">Interactive Overlay / 3D</span>
            <p>Full-viewport effect — click <strong>Expand</strong> to test it live safely.</p>
            <button type="button" className="btn-primary" onClick={() => onExpand(item)}>
              Test Live Fullscreen
            </button>
          </div>
        ) : err ? (
          <div className="preview-fallback">
            <p>{err}</p>
            {err.includes('Reload') && (
              <button type="button" className="btn-primary" onClick={() => window.location.reload()}>
                Reload Page
              </button>
            )}
          </div>
        ) : !inView || !Comp || (paused && isWebGL) ? (
          <div className="live-placeholder">
            <span>{paused && isWebGL ? 'Paused while customizing' : item.name}</span>
          </div>
        ) : (
          <ErrorBoundary key={item.name}>
            <div className={`live-mount ${isFullBleed ? 'live-mount-bg' : ''} ${item.name === 'MagicBento' ? 'live-mount-bento' : ''} ${isScaled ? 'live-mount-scaled' : ''}`}>
              {item.name === 'GradualBlur' && (
                <div className="blur-demo-scroller" aria-hidden="true">
                  <div className="blur-demo-bar" />
                  <p>Scrollable content behind frosted progressive blur overlay.</p>
                  <p>Smooth layered backdrop-filter creates natural depth at the edge.</p>
                  <div className="blur-demo-bar alt" />
                  <p>Ideal for sticky headers, footers, modals, and drawers.</p>
                  <div className="blur-demo-bar" />
                </div>
              )}
              <Comp {...props} />
            </div>
          </ErrorBoundary>
        )}

        <button
          type="button"
          className="expand-btn"
          title={`Customize ${item.name}`}
          aria-label={`Customize ${item.name}`}
          onClick={() => onExpand(item)}
        >
          Customize ⤢
        </button>
      </div>

      <div className="live-card-body">
        <div className="card-head">
          <h3>{item.name}</h3>
          <span className="cat-badge">{item.category}</span>
        </div>
        <p className="card-desc">{item.description || 'Interactive React Bits component.'}</p>
        <div className="dep-row">
          {(item.dependencies || []).length === 0 ? (
            <span className="dep-chip zero">0 deps</span>
          ) : (
            item.dependencies.map(d => (
              <span key={d} className="dep-chip">
                {d.split('@').slice(0, d.startsWith('@') ? 2 : 1).join('@')}
              </span>
            ))
          )}
        </div>
        <div className="card-actions">
          <button
            type="button"
            className={`${selected ? 'btn-selected' : 'btn-primary'} flex-1`}
            onClick={() => onToggleSelect(item.name)}
          >
            {selected ? '✓ Selected' : '+ Select'}
          </button>
          <button type="button" className="btn-ghost" onClick={() => onCopy(item.name)}>
            Copy
          </button>
        </div>
        {onDownload && (
          <button type="button" className="btn-download-row" onClick={() => onDownload(item)}>
            ⬇ Download Files (.zip)
          </button>
        )}
      </div>
    </article>
  );
}
