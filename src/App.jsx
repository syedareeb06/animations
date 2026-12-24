import { useEffect, useMemo, useState } from 'react';
import catalog from './data/catalog.json';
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

const CATEGORIES = ['All', 'Text Animations', 'Backgrounds', 'Animations', 'Micro Interactions', 'UI Components', 'Sounds'];

function loadSaved(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(() => loadSaved('rb_selected', []));
  const [previewItem, setPreviewItem] = useState(null);
  const [basketOpen, setBasketOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [playing, setPlaying] = useState('');

  useEffect(() => {
    localStorage.setItem('rb_selected', JSON.stringify(selected));
  }, [selected]);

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
      notify('Could not copy automatically — select text manually.');
    }
  };

  const handlePlaySound = async item => {
    const key = `./sounds/${item.fileName}`;
    const loader = soundModules[key];
    if (!loader) {
      notify(`Sound file missing for ${item.name}`);
      return;
    }
    setPlaying(item.name);
    try {
      const mod = await loader();
      const recipe = mod.default || mod;
      await playSound(recipe);
    } catch (err) {
      notify(`Could not play ${item.name}: ${err?.message || 'audio blocked'}`);
    } finally {
      window.setTimeout(() => setPlaying(prev => (prev === item.name ? '' : prev)), 350);
    }
  };

  const filteredComponents = useMemo(() => {
    if (category === 'Sounds') return [];
    const q = query.trim().toLowerCase();
    return ALL_COMPONENTS.filter(item => {
      const matchCat = category === 'All' || item.category === category;
      const matchQ = !q || item.name.toLowerCase().includes(q) || (item.description || '').toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [category, query]);

  const filteredSounds = useMemo(() => {
    if (category !== 'Sounds') return [];
    const q = query.trim().toLowerCase();
    return ALL_SOUNDS.filter(item => {
      return !q || item.name.toLowerCase().includes(q) || (item.description || '').toLowerCase().includes(q);
    });
  }, [category, query]);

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
              <h1>React Bits Selector Hub</h1>
              <p>
                Browse, preview live, listen to UI sounds, and select the exact animations you want for any future website — then copy your selection list in one click.
              </p>
            </div>
            <div className="hero-stats">
              <div className="stat-pill"><strong>{ALL_COMPONENTS.length}</strong> Components</div>
              <div className="stat-pill"><strong>{ALL_SOUNDS.length}</strong> Sounds</div>
              <div className="stat-pill"><strong>{selected.length}</strong> Selected</div>
            </div>
          </div>

          <div className="controls">
            <input
              type="search"
              className="search-box"
              placeholder={category === 'Sounds' ? 'Search 200 UI sounds...' : 'Search 241 animations & components by name or description...'}
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
            <button type="button" className="btn-ghost" onClick={() => setBasketOpen(true)}>
              View Selection ({selected.length})
            </button>
          </div>

          <div className="pill-row">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                type="button"
                className={`cat-pill ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat === 'Sounds' ? `Sounds (${ALL_SOUNDS.length})` : cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="container grid-section">
        {category !== 'Sounds' ? (
          <>
            <div className="result-meta">
              <span>Showing <strong>{filteredComponents.length}</strong> components</span>
              <span className="muted">Previews load one at a time for smooth 60fps &amp; zero WebGL crashes.</span>
            </div>
            <div className="card-grid">
              {filteredComponents.map(item => {
                const isSel = selected.includes(item.name);
                return (
                  <article key={item.name} className={`item-card ${isSel ? 'is-selected' : ''}`}>
                    <div className="card-head">
                      <h3>{item.name}</h3>
                      <span className="cat-badge">{item.category.split(' ')[0]}</span>
                    </div>
                    <p className="card-desc">{item.description || 'Interactive React Bits component.'}</p>
                    <div className="dep-row">
                      {(item.dependencies || []).length === 0 ? (
                        <span className="dep-chip zero">0 deps</span>
                      ) : (
                        item.dependencies.map(d => (
                          <span key={d} className="dep-chip">{d.split('@').slice(0, d.startsWith('@') ? 2 : 1).join('@')}</span>
                        ))
                      )}
                    </div>
                    <div className="card-actions">
                      <button type="button" className="btn-primary flex-1" onClick={() => setPreviewItem(item)}>
                        Preview Live
                      </button>
                      <button
                        type="button"
                        className={isSel ? 'btn-selected' : 'btn-ghost'}
                        onClick={() => toggleSelect(item.name)}
                      >
                        {isSel ? '✓ Selected' : '+ Select'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        ) : (
          <>
            <div className="result-meta">
              <span>Showing <strong>{filteredSounds.length}</strong> UI sound effects</span>
              <span className="muted">Click Play to audition any synthesized sound live.</span>
            </div>
            <div className="sound-grid">
              {filteredSounds.map(item => {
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
                      <button
                        type="button"
                        className={isSel ? 'btn-selected' : 'btn-ghost'}
                        onClick={() => toggleSelect(item.name)}
                      >
                        {isSel ? '✓' : '+'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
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
          onCopy={name => copyText(name, `Copied "${name}"`)}
        />
      )}

      {basketOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={() => setBasketOpen(false)}>
          <div className="modal-card" style={{ maxWidth: 680 }} onClick={e => e.stopPropagation()}>
            <header className="modal-header">
              <div>
                <h2>Your Selected Items ({selected.length})</h2>
                <p>Copy and paste this directly into chat whenever you want these added to a website.</p>
              </div>
              <button type="button" className="btn-close" aria-label="Close" onClick={() => setBasketOpen(false)}>×</button>
            </header>
            <div style={{ padding: 22 }}>
              {selected.length === 0 ? (
                <p className="muted">No items selected yet. Click &ldquo;+ Select&rdquo; on any component or sound.</p>
              ) : (
                <>
                  <textarea className="basket-textarea" readOnly value={promptText} />
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 14 }}>
                    <button type="button" className="btn-primary" onClick={() => copyText(promptText, 'Selection prompt copied!')}>
                      Copy Prompt List
                    </button>
                    {selectedDeps.length > 0 && (
                      <button
                        type="button"
                        className="btn-ghost"
                        onClick={() => copyText(`npm install ${selectedDeps.join(' ')}`, 'npm install command copied!')}
                      >
                        Copy npm install
                      </button>
                    )}
                    <button
                      type="button"
                      className="btn-danger"
                      onClick={() => {
                        setSelected([]);
                        notify('Selection cleared');
                      }}
                    >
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
