import { useEffect, useMemo, useState } from 'react';
import catalog from './data/catalog.json';
import LiveCard from './components/LiveCard.jsx';
import PreviewModal from './components/PreviewModal.jsx';
import { playSound } from './sounds/react-bits-sound.js';

const soundModules = import.meta.glob('./sounds/*.js');

const TEXT_KEYS = ['text', 'heading', 'shuffle', 'type', 'focus', 'fuzzy', 'glitch', 'decrypted', 'proximity', 'gradient', 'shiny', 'countup', 'counter', 'loop'];
const BG_KEYS = ['aurora', 'balatro', 'ballpit', 'beams', 'colorbends', 'crt', 'darkveil', 'dither', 'dot', 'evileye', 'faulty', 'ferro', 'flux', 'galaxy', 'ghostfibers', 'gradientwaves', 'grainient', 'grid', 'heatwave', 'hyperspeed', 'iridescence', 'light', 'line', 'liquid', 'magicrings', 'molten', 'orb', 'particle', 'pattern', 'pixelblast', 'pixelsnow', 'plasma', 'prism', 'radar', 'ripplegrid', 'scanner', 'shaper', 'siderays', 'silk', 'sliced', 'softaurora', 'threads', 'topography', 'waves', 'aero', 'acid', 'holomosaic', 'microslats', 'neonglyphs', 'dotfield', 'floatinglines', 'shapewaves'];
const MICRO_KEYS = ['ribbon', 'relay', 'branched', 'chip', 'slots', 'dial', 'float', 'fuse', 'glide', 'hold', 'lattice', 'mention', 'rating', 'pin', 'prompt', 'heart', 'rubber', 'scrub', 'signal', 'slide', 'sling', 'slosh', 'swipe', 'tear', 'thought', 'voice', 'wake', 'diff', 'meter', 'stack', 'gate', 'complete', 'lens', 'trim', 'rail', 'wheel', 'keyreveal', 'foldsend', 'squish', 'spring', 'tooltip', 'dodge', 'radio', 'statusmark', 'bell', 'refine', 'flip', 'crumple', 'shredder', 'flyingbutton'];

function categorize(item) {
  const n = item.name.toLowerCase();
  const d = (item.description || '').toLowerCase();
  if (BG_KEYS.some(k => n.includes(k)) || d.includes('background') || d.includes('shader')) return 'Backgrounds';
  if (TEXT_KEYS.some(k => n.includes(k))) return 'Text Animations';
  if (MICRO_KEYS.some(k => n.includes(k))) return 'Micro Interactions';
  if (d.includes('carousel') || d.includes('gallery') || d.includes('card') || d.includes('menu') || d.includes('nav') || d.includes('sidebar') || d.includes('input') || d.includes('button') || d.includes('slider') || d.includes('dock') || d.includes('stepper')) return 'UI Components';
  return 'Animations';
}

const ALL_COMPONENTS = catalog.components.map(c => ({
  ...c,
  category: categorize(c)
}));

const ALL_SOUNDS = catalog.extra
  .filter(s => !(s.files || []).includes('react-bits-sound.js'))
  .map(s => ({
    ...s,
    fileName: (s.files || [])[0] || ''
  }));

const SECTIONS = [
  { key: 'Text Animations', label: 'Text Animations', desc: 'Kinetic typography, reveal effects, shimmers, and counters.' },
  { key: 'Animations', label: 'Animations', desc: 'Interactive motion effects, trails, transitions, and 3D accents.' },
  { key: 'Micro Interactions', label: 'Micro Interactions', desc: 'Tactile dials, gauges, toggles, buttons, and feedback chips.' },
  { key: 'UI Components', label: 'UI Components', desc: 'Carousels, galleries, cards, navigation bars, and inputs.' },
  { key: 'Backgrounds', label: 'Backgrounds & Shaders', desc: 'Live animated WebGL and canvas backdrops (paged to keep 60fps).' },
  { key: 'Sounds', label: 'UI Sounds', desc: 'All 200 synthesized Web Audio UI sound effects — click Play to hear.' }
];

const PAGE_SIZES = {
  'Backgrounds': 9,
  'Text Animations': 12,
  'Animations': 12,
  'Micro Interactions': 12,
  'UI Components': 12,
  'Sounds': 40
};

function loadSaved(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [section, setSection] = useState('Text Animations');
  const [query, setQuery] = useState('');
  const [bgPage, setBgPage] = useState(1);
  const [selected, setSelected] = useState(() => loadSaved('rb_selected', []));
  const [previewItem, setPreviewItem] = useState(null);
  const [basketOpen, setBasketOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [playing, setPlaying] = useState('');

  useEffect(() => {
    localStorage.setItem('rb_selected', JSON.stringify(selected));
  }, [selected]);

  useEffect(() => {
    setBgPage(1);
  }, [section, query]);

  const notify = msg => {
    setToast(msg);
    window.setTimeout(() => setToast(prev => (prev === msg ? '' : prev)), 2400);
  };

  const toggleSelect = name => {
    setSelected(prev => {
      const exists = prev.includes(name);
      notify(exists ? `Removed ${name}` : `Added ${name} to selection`);
      return exists ? prev.filter(n => n !== name) : [...prev, name];
    });
  };

  const copyText = async (text, label = 'Copied!') => {
    try {
      await navigator.clipboard.writeText(text);
      notify(label);
    } catch {
      notify('Could not copy automatically — copy manually from the box.');
    }
  };

  const handlePlaySound = async item => {
    const loader = soundModules[`./sounds/${item.fileName}`];
    if (!loader) return notify(`Sound file missing for ${item.name}`);
    setPlaying(item.name);
    try {
      const mod = await loader();
      await playSound(mod.default || mod);
    } catch (err) {
      notify(`Could not play ${item.name}`);
    } finally {
      window.setTimeout(() => setPlaying(prev => (prev === item.name ? '' : prev)), 350);
    }
  };

  const sectionCounts = useMemo(() => {
    const counts = { Sounds: ALL_SOUNDS.length };
    SECTIONS.forEach(s => {
      if (s.key !== 'Sounds') {
        counts[s.key] = ALL_COMPONENTS.filter(c => c.category === s.key).length;
      }
    });
    return counts;
  }, []);

  const filteredComponents = useMemo(() => {
    if (section === 'Sounds') return [];
    const q = query.trim().toLowerCase();
    return ALL_COMPONENTS.filter(item => {
      const matchCat = item.category === section;
      const matchQ = !q || item.name.toLowerCase().includes(q) || (item.description || '').toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [section, query]);

  const isBgSection = section === 'Backgrounds';
  const pageSize = PAGE_SIZES[section] || 12;
  const activeTotal = section === 'Sounds' ? filteredSounds.length : filteredComponents.length;
  const totalPages = Math.max(1, Math.ceil(activeTotal / pageSize));
  const visibleComponents = useMemo(() => {
    const start = (bgPage - 1) * pageSize;
    return filteredComponents.slice(start, start + pageSize);
  }, [filteredComponents, bgPage, pageSize]);

  const visibleSounds = useMemo(() => {
    const start = (bgPage - 1) * pageSize;
    return filteredSounds.slice(start, start + pageSize);
  }, [filteredSounds, bgPage, pageSize]);

  const filteredSounds = useMemo(() => {
    if (section !== 'Sounds') return [];
    const q = query.trim().toLowerCase();
    return ALL_SOUNDS.filter(item => !q || item.name.toLowerCase().includes(q) || (item.description || '').toLowerCase().includes(q));
  }, [section, query]);

  const activeMeta = SECTIONS.find(s => s.key === section);

  const selectedDeps = useMemo(() => {
    const set = new Set();
    const lookup = [...ALL_COMPONENTS, ...ALL_SOUNDS];
    selected.forEach(name => {
      const found = lookup.find(x => x.name === name);
      (found?.dependencies || []).forEach(d => {
        if (d) set.add(d.split('@').slice(0, d.startsWith('@') ? 2 : 1).join('@'));
      });
    });
    return [...set].sort();
  }, [selected]);

  const promptText = useMemo(() => {
    if (selected.length === 0) return '';
    return [
      'Add these React Bits items from my local animation folder (C:\\Users\\Syed Areeb Affan\\animation):',
      ...selected.map(n => `- ${n}`),
      selectedDeps.length ? `\nDependencies: npm install ${selectedDeps.join(' ')}` : '\nDependencies: none'
    ].join('\n');
  }, [selected, selectedDeps]);

  return (
    <div>
      <header className="hero">
        <div className="container">
          <div className="hero-top">
            <div>
              <h1>React Bits Live Gallery &amp; Selector</h1>
              <p>
                Every section runs live automatically as you scroll — with real example text, images, and UI elements. Select the exact animations &amp; sounds you want and copy your list in one click.
              </p>
            </div>
            <div className="hero-stats">
              <div className="stat-pill"><strong>{ALL_COMPONENTS.length}</strong> Live Components</div>
              <div className="stat-pill"><strong>{ALL_SOUNDS.length}</strong> Sounds</div>
              <div className="stat-pill"><strong>{selected.length}</strong> Selected</div>
            </div>
          </div>

          <nav className="section-tabs" aria-label="Animation categories">
            {SECTIONS.map(sec => (
              <button
                key={sec.key}
                type="button"
                className={`cat-pill ${section === sec.key ? 'active' : ''}`}
                onClick={() => {
                  setSection(sec.key);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                {sec.label} <span className="pill-count">{sectionCounts[sec.key]}</span>
              </button>
            ))}
          </nav>

          <div className="controls">
            <input
              type="search"
              className="search-box"
              placeholder={`Search in ${activeMeta?.label}…`}
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
            <button type="button" className="btn-ghost" onClick={() => setBasketOpen(true)}>
              View Selection ({selected.length})
            </button>
          </div>
        </div>
      </header>

      <main className="container grid-section">
        <div className="section-banner">
          <div>
            <h2>{activeMeta?.label}</h2>
            <p>{activeMeta?.desc}</p>
          </div>
          {totalPages > 1 && (
            <div className="pager">
              <button type="button" className="btn-ghost" disabled={bgPage === 1} onClick={() => setBgPage(p => Math.max(1, p - 1))}>
                ← Prev
              </button>
              <span>Page {bgPage} of {totalPages} ({activeTotal} items)</span>
              <button type="button" className="btn-ghost" disabled={bgPage === totalPages} onClick={() => setBgPage(p => Math.min(totalPages, p + 1))}>
                Next →
              </button>
            </div>
          )}
        </div>

        {section !== 'Sounds' ? (
          <>
            <div className={`live-grid ${isBgSection ? 'live-grid-bg' : ''}`}>
              {visibleComponents.map(item => (
                <LiveCard
                  key={item.name}
                  item={item}
                  isBackground={isBgSection}
                  selected={selected.includes(item.name)}
                  onToggleSelect={toggleSelect}
                  onExpand={setPreviewItem}
                  onCopy={(text, msg) => copyText(text, msg || `Copied "${text}"`)}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="pager pager-bottom">
                <button type="button" className="btn-ghost" disabled={bgPage === 1} onClick={() => { setBgPage(p => Math.max(1, p - 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                  ← Prev Page
                </button>
                <span>Page {bgPage} of {totalPages} ({activeTotal} live {isBgSection ? 'shaders' : 'items'})</span>
                <button type="button" className="btn-ghost" disabled={bgPage === totalPages} onClick={() => { setBgPage(p => Math.min(totalPages, p + 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                  Next Page →
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="sound-grid">
              {visibleSounds.map(item => {
                const isSel = selected.includes(item.name);
                return (
                  <article key={item.name} className={`item-card ${isSel ? 'is-selected' : ''}`}>
                    <div className="card-head">
                      <h3>{item.name.replace(/^Sound/, '')}</h3>
                      <span className="cat-badge">Sound</span>
                    </div>
                    <p className="card-desc">{item.description || item.fileName}</p>
                    <div className="card-actions">
                      <button type="button" className="btn-primary flex-1" onClick={() => handlePlaySound(item)}>
                        {playing === item.name ? 'Playing…' : '▶ Play'}
                      </button>
                      <button type="button" className={isSel ? 'btn-selected' : 'btn-ghost'} onClick={() => toggleSelect(item.name)}>
                        {isSel ? '✓' : '+'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
            {totalPages > 1 && (
              <div className="pager pager-bottom">
                <button type="button" className="btn-ghost" disabled={bgPage === 1} onClick={() => { setBgPage(p => Math.max(1, p - 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                  ← Prev Page
                </button>
                <span>Page {bgPage} of {totalPages} ({activeTotal} sounds)</span>
                <button type="button" className="btn-ghost" disabled={bgPage === totalPages} onClick={() => { setBgPage(p => Math.min(totalPages, p + 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                  Next Page →
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {selected.length > 0 && (
        <div className="basket-bar">
          <span><strong>{selected.length}</strong> item{selected.length === 1 ? '' : 's'} selected</span>
          <button type="button" className="btn-primary" onClick={() => setBasketOpen(true)}>
            Copy Selection List
          </button>
        </div>
      )}

      {previewItem && (
        <PreviewModal
          item={previewItem}
          selected={selected.includes(previewItem.name)}
          onToggleSelect={toggleSelect}
          onClose={() => setPreviewItem(null)}
          onCopy={(text, msg) => copyText(text, msg || `Copied "${text}"`)}
        />
      )}

      {basketOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={() => setBasketOpen(false)}>
          <div className="modal-card" style={{ maxWidth: 680 }} onClick={e => e.stopPropagation()}>
            <header className="modal-header">
              <div>
                <h2>Your Selected Items ({selected.length})</h2>
                <p>Paste this into chat whenever you want these added to a website.</p>
              </div>
              <button type="button" className="btn-close" aria-label="Close" onClick={() => setBasketOpen(false)}>×</button>
            </header>
            <div style={{ padding: 22 }}>
              {selected.length === 0 ? (
                <p className="muted">No items selected yet.</p>
              ) : (
                <>
                  <textarea className="basket-textarea" readOnly value={promptText} />
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 14 }}>
                    <button type="button" className="btn-primary" onClick={() => copyText(promptText, 'Selection prompt copied!')}>
                      Copy Prompt List
                    </button>
                    {selectedDeps.length > 0 && (
                      <button type="button" className="btn-ghost" onClick={() => copyText(`npm install ${selectedDeps.join(' ')}`, 'npm install copied!')}>
                        Copy npm install
                      </button>
                    )}
                    <button type="button" className="btn-danger" onClick={() => { setSelected([]); notify('Selection cleared'); }}>
                      Clear All
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
