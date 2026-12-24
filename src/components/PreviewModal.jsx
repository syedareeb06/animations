import { useEffect, useState } from 'react';
import ErrorBoundary from './ErrorBoundary.jsx';

import sample1 from '../assets/sample-1.jpg';
import sample2 from '../assets/sample-2.webp';
import sample3 from '../assets/sample-3.jpeg';
import sample4 from '../assets/sample-4.jpeg';
import sample5 from '../assets/sample-5.jpeg';
import sample6 from '../assets/sample-6.jpeg';

const SAMPLE_IMGS = [sample1, sample2, sample3, sample4, sample5, sample6];
const SAMPLE_GALLERY = SAMPLE_IMGS.map((src, i) => ({
  src,
  image: src,
  alt: `Sample ${i + 1}`,
  title: `Design ${i + 1}`,
  subtitle: 'Interactive preview',
  label: `Item ${i + 1}`,
  link: '#'
}));

const modules = import.meta.glob('./reactbits/*.jsx');

function getSmartProps(name) {
  const n = name.toLowerCase();
  if (n.includes('carousel') || n.includes('gallery') || n.includes('wall') || n.includes('posters') || n.includes('bounce') || n.includes('stack') || n.includes('cards') || n.includes('menu') && n.includes('infinite')) {
    return { items: SAMPLE_GALLERY, images: SAMPLE_IMGS };
  }
  if (n.includes('orbit') || n.includes('trail')) {
    return { images: SAMPLE_IMGS, items: SAMPLE_IMGS };
  }
  if (n.includes('rippledistortion') || n.includes('maskedheading') || n.includes('pixeltransition') || n.includes('tiltedcard') || n.includes('decaycard') || n.includes('halftone')) {
    return { src: sample1, image: sample1, imageSrc: sample1, text: 'REACT BITS' };
  }
  if (n.includes('text') || n.includes('heading') || n.includes('shuffle') || n.includes('focus') || n.includes('loop') || n.includes('float')) {
    return { text: 'Interactive React Bits', children: 'Interactive React Bits' };
  }
  if (n === 'countup') return { to: 442, duration: 1.6 };
  if (n === 'counter') return { value: 442 };
  if (n === 'rubbersegment') {
    return { items: ['One', 'Two', 'Three'], defaultValue: 'One' };
  }
  if (n === 'glideselect') {
    return { options: ['Freshwater', 'Tropical', 'Saltwater'], defaultValue: 'Freshwater' };
  }
  if (n === 'spotlightcard' || n === 'borderglow' || n === 'glarehover' || n === 'electricborder' || n === 'starborder' || n === 'magnet' || n === 'clickspark' || n === 'animatedcontent' || n === 'fadecontent' || n === 'glasssurface' || n === 'gradualblur') {
    return {
      children: (
        <div className="sample-wrap-card">
          <strong>{name}</strong>
          <span>Hover, click, or move your cursor here</span>
        </div>
      )
    };
  }
  if (n === 'circularText'.toLowerCase()) return { text: 'REACT*BITS*SELECTOR*' };
  if (n === 'scrollvelocity') return { texts: ['React Bits', 'Animation Hub'] };
  if (n === 'rotatingtext') return { texts: ['Smooth', 'Creative', 'Interactive'] };
  if (n === 'texttype') return { text: ['React Bits Preview', 'Pick what you love'] };
  if (n === 'thoughtline') return { label: 'Thinking...', steps: ['Step 1: Browse', 'Step 2: Preview', 'Step 3: Select'] };
  if (n === 'tearticket') {
    return {
      width: 400,
      height: 190,
      stubSize: 120,
      image: sample1,
      children: <div style={{ color: '#fff' }}><strong>Preview Ticket</strong><p style={{ margin: '6px 0 0', fontSize: 13 }}>Pull the stub to tear</p></div>,
      stub: <div style={{ color: '#111', fontWeight: 700, textAlign: 'center' }}>TEAR</div>
    };
  }
  return {};
}

export default function PreviewModal({ item, selected, onToggleSelect, onClose, onCopy }) {
  const [Comp, setComp] = useState(null);
  const [loadErr, setLoadErr] = useState('');

  useEffect(() => {
    let active = true;
    setComp(null);
    setLoadErr('');
    const key = `./reactbits/${item.name}.jsx`;
    const loader = modules[key];
    if (!loader) {
      setLoadErr('Module file not found.');
      return;
    }
    loader()
      .then(mod => {
        if (!active) return;
        const resolved = mod.default || Object.values(mod)[0];
        if (!resolved) {
          setLoadErr('No default component export found.');
        } else {
          setComp(() => resolved);
        }
      })
      .catch(err => {
        if (!active) return;
        setLoadErr(err?.message || 'Failed to load component.');
      });
    return () => {
      active = false;
    };
  }, [item.name]);

  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const props = getSmartProps(item.name);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={`Preview ${item.name}`} onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()}>
        <header className="modal-header">
          <div>
            <h2>{item.name}</h2>
            <p>{item.description || 'React Bits component preview'}</p>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-ghost" onClick={() => onCopy(item.name)}>
              Copy Name
            </button>
            <button
              type="button"
              className={selected ? 'btn-selected' : 'btn-primary'}
              onClick={() => onToggleSelect(item.name)}
            >
              {selected ? '✓ Selected' : '+ Select'}
            </button>
            <button type="button" className="btn-close" aria-label="Close preview" onClick={onClose}>
              ×
            </button>
          </div>
        </header>

        <div className="modal-stage">
          <ErrorBoundary key={item.name}>
            {loadErr ? (
              <div className="preview-fallback">
                <h4>Preview unavailable</h4>
                <p>{loadErr}</p>
              </div>
            ) : !Comp ? (
              <div className="preview-loading">Loading {item.name}…</div>
            ) : (
              <div className="preview-host">
                <Comp {...props} />
              </div>
            )}
          </ErrorBoundary>
        </div>

        <footer className="modal-footer">
          <div>
            <strong>Dependencies:</strong>{' '}
            {item.dependencies && item.dependencies.length > 0
              ? item.dependencies.map(d => <code key={d}>{d}</code>)
              : <span className="muted">None (zero extra deps)</span>}
          </div>
          <div>
            <strong>Files:</strong>{' '}
            {(item.files || []).map(f => <code key={f}>{f}</code>)}
          </div>
        </footer>
      </div>
    </div>
  );
}
