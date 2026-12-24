import { useEffect, useMemo, useRef, useState } from 'react';
import catalog from './data/catalog.json';
import officialCategories from './data/officialCategories.json';
import LiveCard from './components/LiveCard.jsx';
import PreviewModal from './components/PreviewModal.jsx';
import CodeViewerModal from './components/CodeViewerModal.jsx';
import GetStartedView from './components/GetStartedView.jsx';
import TemplatesView, { TEMPLATE_ITEMS } from './components/TemplatesView.jsx';
import OpenSourceView from './components/OpenSourceView.jsx';
import OpenSourceStage from './components/OpenSourceStage.jsx';
import { playSound } from './sounds/react-bits-sound.js';
import { downloadBundle, downloadSingleItem } from './utils/downloadUtils.js';

const soundModules = import.meta.glob('./sounds/*.js');

const EXTRA_CATEGORY_OVERRIDES = {
  EvilEye: 'Backgrounds',
  FlyingButton: 'Micro Interactions'
};

function categorize(item) {
  return officialCategories[item.name] || EXTRA_CATEGORY_OVERRIDES[item.name] || 'Animations';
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
  { key: 'Sounds', label: 'UI Sounds', desc: 'All 200 synthesized Web Audio UI sound effects — click Play to hear.' },
  { key: 'Templates', label: 'Templates & Charts', desc: 'Original zero-dependency React + CSS data charts, KPI cards, mouse effects, and full section templates.' },
  { key: 'Open-Source', label: 'Open-Source Catalog', desc: 'Free open-source registries saved locally (Magic UI, Motion Primitives, Aceternity UI Free).' },
  { key: 'Get Started', label: 'Get Started & Tools', desc: 'CLI installation (shadcn / jsrepo), MCP server, AI skill, and official free React Bits browser tools.' }
];

const PAGE_SIZES = {
  'Backgrounds': 6,
  'Animations': 6,
  'UI Components': 6,
  'Micro Interactions': 9,
  'Text Animations': 12,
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
  const [codeModalItem, setCodeModalItem] = useState(null);
  const [basketOpen, setBasketOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [playing, setPlaying] = useState('');
  const [downloading, setDownloading] = useState(false);
  const [showAllOsSearch, setShowAllOsSearch] = useState(false);
  const [osData, setOsData] = useState(null);
  const [osLoading, setOsLoading] = useState(false);
  const [osError, setOsError] = useState('');
  const searchInputRef = useRef(null);

  const openSourceItems = useMemo(() => {
    if (!osData?.sources) return [];
    return osData.sources.flatMap(source =>
      (source.items || []).map(item => ({
        ...item,
        sourceId: source.id,
        sourceName: source.name,
        localPath: `C:\\Users\\Syed Areeb Affan\\animation\\opensource\\${source.id}\\components\\`
      }))
    );
  }, [osData]);

  useEffect(() => {
    const needOs = section === 'Open-Source' || query.trim().length > 0;
    if (!needOs || osData || osLoading) return;
    setOsLoading(true);
    setOsError('');
    fetch('./data/opensource.json')
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(json => setOsData(json))
      .catch(err => setOsError(err?.message || 'Failed to load open-source catalog'))
      .finally(() => setOsLoading(false));
  }, [section, query, osData, osLoading]);

  useEffect(() => {
    localStorage.setItem('rb_selected', JSON.stringify(selected));
  }, [selected]);

  useEffect(() => {
    setBgPage(1);
    setShowAllOsSearch(false);
  }, [section, query]);

  useEffect(() => {
    const onKey = e => {
      if (e.key === '/' && !previewItem && !codeModalItem && !basketOpen) {
        const tag = (e.target?.tagName || '').toLowerCase();
        if (tag !== 'input' && tag !== 'textarea' && tag !== 'select') {
          e.preventDefault();
          searchInputRef.current?.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewItem, codeModalItem, basketOpen]);

  const notify = msg => {
    setToast(msg);
    window.setTimeout(() => setToast(prev => (prev === msg ? '' : prev)), 2400);
  };

  const resolveDownloadRecord = key => {
    if (key.includes(':')) {
      const [srcId, name] = key.split(':');
      const os = openSourceItems.find(i => i.sourceId === srcId && i.name === name);
      if (os) {
        return {
          kind: 'opensource',
          name: os.name,
          title: os.title,
          sourceId: os.sourceId,
          sourceName: os.sourceName,
          files: os.files,
          dependencies: os.dependencies,
          cliUrl: os.cliUrl,
          remoteOnly: Boolean(os.remoteOnly)
        };
      }
    }
    const rb = ALL_COMPONENTS.find(c => c.name === key);
    if (rb) return { kind: 'reactbits', name: rb.name, files: rb.files, dependencies: rb.dependencies };
    const snd = ALL_SOUNDS.find(s => s.name === key);
    if (snd) return { kind: 'sound', name: snd.name, files: snd.files, dependencies: snd.dependencies };
    const tpl = TEMPLATE_ITEMS.find(t => t.name === key);
    if (tpl) return { kind: 'template', name: tpl.name, dependencies: [] };
    return null;
  };

  const handleDownloadOne = async record => {
    if (!record) return;
    const normalized = record.kind
      ? record
      : record.fileName
      ? { kind: 'sound', name: record.name, files: record.files, dependencies: record.dependencies }
      : { kind: 'reactbits', name: record.name, files: record.files, dependencies: record.dependencies };
    notify(`Preparing ${normalized.name}.zip…`);
    try {
      await downloadSingleItem(normalized);
      notify(`Downloaded ${normalized.name}.zip!`);
    } catch (err) {
      notify(`Download failed: ${err?.message || 'Error'}`);
    }
  };

  const handleDownloadSelected = async () => {
    const records = selected.map(resolveDownloadRecord).filter(Boolean);
    if (records.length === 0) return notify('No downloadable items selected.');
    setDownloading(true);
    notify(`Bundling ${records.length} item${records.length === 1 ? '' : 's'}…`);
    try {
      const zipName = records.length === 1 ? `${records[0].name}.zip` : `animations-selection-${records.length}.zip`;
      const res = await downloadBundle(records, zipName);
      notify(`Downloaded ${res.fileCount} files in ${zipName}!`);
    } catch (err) {
      notify(`Download failed: ${err?.message || 'Error'}`);
    } finally {
      setDownloading(false);
    }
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
    const counts = {
      Sounds: ALL_SOUNDS.length,
      Templates: TEMPLATE_ITEMS.length,
      'Open-Source': openSourceItems.length || 5660,
      'Get Started': 5
    };
    SECTIONS.forEach(s => {
      if (s.key !== 'Sounds' && s.key !== 'Templates' && s.key !== 'Open-Source' && s.key !== 'Get Started') {
        counts[s.key] = ALL_COMPONENTS.filter(c => c.category === s.key).length;
      }
    });
    return counts;
  }, [openSourceItems.length]);

  const isSearching = query.trim().length > 0;

  const filteredComponents = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q) {
      return ALL_COMPONENTS.filter(item =>
        item.name.toLowerCase().includes(q) ||
        (item.description || '').toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    }
    if (section === 'Sounds' || section === 'Templates' || section === 'Open-Source' || section === 'Get Started') return [];
    return ALL_COMPONENTS.filter(item => item.category === section);
  }, [section, query]);

  const filteredTemplates = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return TEMPLATE_ITEMS.filter(item =>
      item.name.toLowerCase().includes(q) ||
      (item.desc || '').toLowerCase().includes(q) ||
      item.group.toLowerCase().includes(q)
    );
  }, [query]);

  const filteredOpenSource = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return openSourceItems.filter(item =>
      item.name.toLowerCase().includes(q) ||
      (item.title || '').toLowerCase().includes(q) ||
      (item.description || '').toLowerCase().includes(q) ||
      item.sourceName.toLowerCase().includes(q)
    );
  }, [query, openSourceItems]);

  const filteredSounds = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q) {
      return ALL_SOUNDS.filter(item =>
        item.name.toLowerCase().includes(q) ||
        (item.description || '').toLowerCase().includes(q)
      );
    }
    if (section !== 'Sounds') return [];
    return ALL_SOUNDS;
  }, [section, query]);

  const isBgSection = !isSearching && section === 'Backgrounds';
  const pageSize = isSearching ? 6 : (PAGE_SIZES[section] || 6);
  const activeTotal = isSearching
    ? filteredComponents.length + filteredSounds.length + filteredTemplates.length + filteredOpenSource.length
    : section === 'Sounds'
    ? filteredSounds.length
    : filteredComponents.length;
  const totalPages = Math.max(1, Math.ceil((isSearching ? filteredComponents.length : activeTotal) / pageSize));
  const visibleComponents = useMemo(() => {
    const start = (bgPage - 1) * pageSize;
    return filteredComponents.slice(start, start + pageSize);
  }, [filteredComponents, bgPage, pageSize]);

  const visibleSounds = useMemo(() => {
    if (isSearching) return filteredSounds.slice(0, 40);
    const start = (bgPage - 1) * pageSize;
    return filteredSounds.slice(start, start + pageSize);
  }, [filteredSounds, bgPage, pageSize, isSearching]);

  const activeMeta = SECTIONS.find(s => s.key === section);

  const selectedDeps = useMemo(() => {
    const set = new Set();
    const lookup = [...ALL_COMPONENTS, ...ALL_SOUNDS, ...openSourceItems.map(i => ({ ...i, name: `${i.sourceId}:${i.name}` }))];
    selected.forEach(name => {
      const found = lookup.find(x => x.name === name);
      (found?.dependencies || []).forEach(d => {
        if (d) set.add(d.split('@').slice(0, d.startsWith('@') ? 2 : 1).join('@'));
      });
    });
    return [...set].sort();
  }, [selected, openSourceItems]);

  const selectAllVisible = () => {
    const names = section === 'Sounds'
      ? visibleSounds.map(s => s.name)
      : visibleComponents.map(c => c.name);
    if (names.length === 0) return;
    setSelected(prev => {
      const merged = new Set([...prev, ...names]);
      notify(`Added ${merged.size - prev.length} items from this page`);
      return [...merged];
    });
  };

  const promptText = useMemo(() => {
    if (selected.length === 0) return '';
    return [
      'Add these items from Animations and Live Gallery & Selector:',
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
              <h1>Animations and Live Gallery &amp; Selector</h1>
              <p>
                Browse, customize, copy names, or download clean <code>.zip</code> bundles for any component, UI sound, original template, or free open-source block — single or multiple at once.
              </p>
            </div>
            <div className="hero-stats">
              <div className="stat-pill"><strong>{ALL_COMPONENTS.length}</strong> Components</div>
              <div className="stat-pill"><strong>{TEMPLATE_ITEMS.length}</strong> Templates</div>
              <div className="stat-pill"><strong>{ALL_SOUNDS.length}</strong> Sounds</div>
              <div className="stat-pill"><strong>{openSourceItems.length || 5660}</strong> Open-Source</div>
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
              ref={searchInputRef}
              type="search"
              className="search-box"
              placeholder={`Search ALL ${ALL_COMPONENTS.length} components, ${ALL_SOUNDS.length} sounds, ${TEMPLATE_ITEMS.length} templates & ${openSourceItems.length || 5660} open-source… (press /)`}
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
            {isSearching && (
              <button type="button" className="btn-ghost" onClick={() => setQuery('')}>
                Clear Search
              </button>
            )}
            {!isSearching && section !== 'Get Started' && section !== 'Templates' && section !== 'Open-Source' && (
              <button type="button" className="btn-ghost" onClick={selectAllVisible}>
                + Select Page
              </button>
            )}
            <button type="button" className="btn-ghost" onClick={() => setBasketOpen(true)}>
              View Selection ({selected.length})
            </button>
          </div>
        </div>
      </header>

      <main className="container grid-section">
        <div className="section-banner">
          <div>
            <h2>{isSearching ? `Search Results for "${query.trim()}"` : activeMeta?.label}</h2>
            <p>
              {isSearching
                ? `Found ${filteredComponents.length} React Bits, ${filteredTemplates.length} template${filteredTemplates.length === 1 ? '' : 's'}, ${filteredOpenSource.length} open-source, and ${filteredSounds.length} sound${filteredSounds.length === 1 ? '' : 's'}.`
                : activeMeta?.desc}
            </p>
          </div>
          {!isSearching && section !== 'Get Started' && section !== 'Templates' && section !== 'Open-Source' && totalPages > 1 && (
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

        {isSearching ? (
          activeTotal === 0 ? (
            <div className="preview-fallback" style={{ margin: '48px auto' }}>
              <h4>No matches found</h4>
              <p>Nothing matched &ldquo;{query.trim()}&rdquo; in any section.</p>
              <button type="button" className="btn-primary" onClick={() => setQuery('')}>
                Clear Search
              </button>
            </div>
          ) : (
            <>
              {filteredComponents.length > 0 && (
                <div style={{ marginBottom: 36 }}>
                  <h3 style={{ margin: '0 0 14px', fontSize: '1.15rem' }}>
                    Components ({filteredComponents.length})
                  </h3>
                  <div className="live-grid">
                    {visibleComponents.map(item => (
                      <LiveCard
                        key={item.name}
                        item={item}
                        isBackground={item.category === 'Backgrounds'}
                        paused={Boolean(previewItem)}
                        selected={selected.includes(item.name)}
                        onToggleSelect={toggleSelect}
                        onExpand={setPreviewItem}
                        onCopy={(text, msg) => copyText(text, msg || `Copied "${text}"`)}
                        onDownload={handleDownloadOne}
                      />
                    ))}
                  </div>
                  {totalPages > 1 && (
                    <div className="pager pager-bottom">
                      <button type="button" className="btn-ghost" disabled={bgPage === 1} onClick={() => { setBgPage(p => Math.max(1, p - 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                        ← Prev Page
                      </button>
                      <span>Page {bgPage} of {totalPages} ({filteredComponents.length} matching components)</span>
                      <button type="button" className="btn-ghost" disabled={bgPage === totalPages} onClick={() => { setBgPage(p => Math.min(totalPages, p + 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                        Next Page →
                      </button>
                    </div>
                  )}
                </div>
              )}

              {filteredTemplates.length > 0 && (
                <div style={{ marginBottom: 36 }}>
                  <h3 style={{ margin: '0 0 14px', fontSize: '1.15rem' }}>
                    Original Templates &amp; Effects ({filteredTemplates.length})
                  </h3>
                  <div className="os-grid">
                    {filteredTemplates.map(item => {
                      const isSel = selected.includes(item.name);
                      return (
                        <article key={item.name} className={`item-card os-card ${isSel ? 'is-selected' : ''}`}>
                          <div className="card-head">
                            <div>
                              <h3>{item.name}</h3>
                              <p className="card-desc">{item.desc}</p>
                            </div>
                            <span className="cat-badge">{item.group}</span>
                          </div>
                          <div className="card-actions">
                            <button type="button" className="btn-ghost" onClick={() => copyText(`import ${item.name} from './templates/${item.name}.jsx';`, `Copied import for ${item.name}!`)}>
                              Copy Import
                            </button>
                            <button type="button" className="btn-ghost" onClick={() => { setSection('Templates'); setQuery(''); }}>
                              Open Live
                            </button>
                            <button type="button" className="btn-ghost" onClick={() => setCodeModalItem({ kind: 'template', name: item.name, dependencies: [] })}>
                              View Code
                            </button>
                            <button type="button" className={isSel ? 'btn-selected flex-1' : 'btn-primary flex-1'} onClick={() => toggleSelect(item.name)}>
                              {isSel ? '✓ Selected' : '+ Select'}
                            </button>
                          </div>
                          <button type="button" className="btn-download-row" onClick={() => handleDownloadOne({ kind: 'template', name: item.name, dependencies: [] })}>
                            ⬇ Download Files (.zip)
                          </button>
                        </article>
                      );
                    })}
                  </div>
                </div>
              )}

              {filteredOpenSource.length > 0 && (
                <div style={{ marginBottom: 36 }}>
                  <h3 style={{ margin: '0 0 14px', fontSize: '1.15rem' }}>
                    Open-Source Catalog ({filteredOpenSource.length})
                  </h3>
                  <div className="os-grid">
                    {(showAllOsSearch ? filteredOpenSource : filteredOpenSource.slice(0, 24)).map(item => {
                      const selKey = `${item.sourceId}:${item.name}`;
                      const isSel = selected.includes(selKey);
                      return (
                        <article key={selKey} className={`item-card os-card ${isSel ? 'is-selected' : ''}`}>
                          <OpenSourceStage item={item} />
                          <div className="card-head">
                            <div>
                              <h3>{item.title || item.name}</h3>
                              <p className="card-desc">{item.description || item.name}</p>
                            </div>
                            <span className="cat-badge">{item.sourceName}</span>
                          </div>
                          <div className="card-actions">
                            <button type="button" className="btn-ghost" onClick={() => copyText(item.name, `Copied "${item.name}"`)}>
                              Copy Name
                            </button>
                            <button type="button" className="btn-ghost" onClick={() => copyText(`${item.localPath}${item.files?.[0] || item.name}`, 'Copied local path!')}>
                              Copy Path
                            </button>
                            <button type="button" className="btn-ghost" onClick={() => setCodeModalItem({ kind: 'opensource', name: item.name, title: item.title, sourceId: item.sourceId, sourceName: item.sourceName, files: item.files, dependencies: item.dependencies, cliUrl: item.cliUrl, remoteOnly: Boolean(item.remoteOnly) })}>
                              View Code
                            </button>
                            <button type="button" className={isSel ? 'btn-selected flex-1' : 'btn-primary flex-1'} onClick={() => toggleSelect(selKey)}>
                              {isSel ? '✓ Selected' : '+ Select'}
                            </button>
                          </div>
                          <button
                            type="button"
                            className="btn-download-row"
                            onClick={() => handleDownloadOne({ kind: 'opensource', name: item.name, title: item.title, sourceId: item.sourceId, sourceName: item.sourceName, files: item.files, dependencies: item.dependencies, cliUrl: item.cliUrl, remoteOnly: Boolean(item.remoteOnly) })}
                          >
                            ⬇ Download Files (.zip)
                          </button>
                        </article>
                      );
                    })}
                  </div>
                  {!showAllOsSearch && filteredOpenSource.length > 24 && (
                    <div style={{ marginTop: 14, textAlign: 'center' }}>
                      <button type="button" className="btn-ghost" onClick={() => setShowAllOsSearch(true)}>
                        Show all {filteredOpenSource.length} matching open-source items
                      </button>
                    </div>
                  )}
                </div>
              )}

              {filteredSounds.length > 0 && (
                <div>
                  <h3 style={{ margin: '0 0 14px', fontSize: '1.15rem' }}>
                    UI Sounds ({filteredSounds.length})
                  </h3>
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
                          <button type="button" className="btn-download-row" onClick={() => handleDownloadOne({ kind: 'sound', name: item.name, files: item.files, dependencies: item.dependencies })}>
                            ⬇ Download (.zip)
                          </button>
                        </article>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          )
        ) : section === 'Templates' ? (
          <TemplatesView
            selected={selected}
            onToggleSelect={toggleSelect}
            onCopy={(text, msg) => copyText(text, msg || 'Copied!')}
            onDownload={handleDownloadOne}
            onViewCode={setCodeModalItem}
          />
        ) : section === 'Open-Source' ? (
          <OpenSourceView
            data={osData}
            loading={osLoading}
            error={osError}
            selected={selected}
            onToggleSelect={toggleSelect}
            onCopy={(text, msg) => copyText(text, msg || 'Copied!')}
            onDownload={handleDownloadOne}
            onViewCode={setCodeModalItem}
          />
        ) : section === 'Get Started' ? (
          <GetStartedView
            totalComponents={ALL_COMPONENTS.length}
            totalSounds={ALL_SOUNDS.length}
            onCopy={(text, msg) => copyText(text, msg || 'Copied!')}
          />
        ) : section !== 'Sounds' ? (
          <>
            <div className={`live-grid ${isBgSection ? 'live-grid-bg' : ''}`}>
              {visibleComponents.map(item => (
                <LiveCard
                  key={item.name}
                  item={item}
                  isBackground={isBgSection}
                  paused={Boolean(previewItem)}
                  selected={selected.includes(item.name)}
                  onToggleSelect={toggleSelect}
                  onExpand={setPreviewItem}
                  onCopy={(text, msg) => copyText(text, msg || `Copied "${text}"`)}
                  onDownload={handleDownloadOne}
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
                    <button type="button" className="btn-download-row" onClick={() => handleDownloadOne({ kind: 'sound', name: item.name, files: item.files, dependencies: item.dependencies })}>
                      ⬇ Download (.zip)
                    </button>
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
          <button type="button" className="btn-primary" disabled={downloading} onClick={handleDownloadSelected}>
            {downloading ? 'Bundling…' : '⬇ Download ZIP'}
          </button>
          <button type="button" className="btn-ghost" onClick={() => setBasketOpen(true)}>
            Copy List
          </button>
          <button
            type="button"
            className="btn-ghost"
            title="Clear selection"
            aria-label="Clear selection"
            onClick={() => { setSelected([]); notify('Selection cleared'); }}
          >
            ×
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
          onDownload={handleDownloadOne}
        />
      )}

      {codeModalItem && (
        <CodeViewerModal
          record={codeModalItem}
          selected={selected.includes(
            codeModalItem.kind === 'opensource'
              ? `${codeModalItem.sourceId}:${codeModalItem.name}`
              : codeModalItem.name
          )}
          onToggleSelect={toggleSelect}
          onCopy={(text, msg) => copyText(text, msg || 'Copied!')}
          onDownload={handleDownloadOne}
          onClose={() => setCodeModalItem(null)}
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
                    <button type="button" className="btn-primary" disabled={downloading} onClick={handleDownloadSelected}>
                      {downloading ? 'Bundling…' : `⬇ Download All (${selected.length}) as .zip`}
                    </button>
                    <button type="button" className="btn-ghost" onClick={() => copyText(promptText, 'Selection prompt copied!')}>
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
