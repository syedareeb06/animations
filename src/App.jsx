import { useEffect, useMemo, useRef, useState } from 'react';
import catalog from './data/catalog.json';
import officialCategories from './data/officialCategories.json';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import LiveCard from './components/LiveCard.jsx';
import PreviewModal from './components/PreviewModal.jsx';
import CodeViewerModal from './components/CodeViewerModal.jsx';
import GetStartedView from './components/GetStartedView.jsx';
import { TEMPLATE_ITEMS } from './components/TemplatesView.jsx';
import OpenSourceStage from './components/OpenSourceStage.jsx';
import { hasLiveOsDemo, LIVE_OS_DEMO_COUNT } from './os-demos/index.jsx';
import { USE_CATEGORIES, categorizeOpenSource, categorizeTemplate } from './utils/useCategories.js';
import { playSound } from './sounds/react-bits-sound.js';
import { downloadBundle, downloadSingleItem } from './utils/downloadUtils.js';

const soundModules = import.meta.glob(['./sounds/*.js', '!./sounds/react-bits-sound.js']);

const EXTRA_CATEGORY_OVERRIDES = {
  EvilEye: 'Backgrounds',
  FlyingButton: 'Micro Interactions'
};

function categorizeRb(item) {
  return officialCategories[item.name] || EXTRA_CATEGORY_OVERRIDES[item.name] || 'Animations';
}

const ALL_COMPONENTS = catalog.components.map(c => ({
  ...c,
  kind: 'reactbits',
  category: categorizeRb(c),
  isLive: true
}));

const ALL_TEMPLATES = TEMPLATE_ITEMS.map(t => ({
  ...t,
  kind: 'template',
  category: categorizeTemplate(t),
  isLive: true
}));

const ALL_SOUNDS = catalog.extra
  .filter(s => !(s.files || []).includes('react-bits-sound.js'))
  .map(s => ({
    ...s,
    kind: 'sound',
    fileName: (s.files || [])[0] || ''
  }));

const PAGE_SIZE = 12;
const SOUND_PAGE_SIZE = 40;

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
  const [page, setPage] = useState(1);
  const [liveOnly, setLiveOnly] = useState(false);
  const [sourceFilter, setSourceFilter] = useState('all');
  const [selected, setSelected] = useState(() => loadSaved('rb_selected', []));
  const [previewItem, setPreviewItem] = useState(null);
  const [codeModalItem, setCodeModalItem] = useState(null);
  const [basketOpen, setBasketOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [playing, setPlaying] = useState('');
  const [downloading, setDownloading] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [osData, setOsData] = useState(null);
  const [osLoading, setOsLoading] = useState(false);
  const [osError, setOsError] = useState('');
  const searchInputRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 320);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (osData || osLoading) return;
    setOsLoading(true);
    setOsError('');
    fetch('./data/opensource.json')
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(json => setOsData(json))
      .catch(err => setOsError(err?.message || 'Failed to load catalog'))
      .finally(() => setOsLoading(false));
  }, [osData, osLoading]);

  const openSourceItems = useMemo(() => {
    if (!osData?.sources) return [];
    return osData.sources.flatMap(source =>
      (source.items || []).map(item => {
        const enriched = {
          ...item,
          kind: 'opensource',
          sourceId: source.id,
          sourceName: source.name,
          isLive: hasLiveOsDemo(source.id, item.name, item.files),
          localPath: `C:\\Users\\Syed Areeb Affan\\animation\\opensource\\${source.id}\\components\\`
        };
        enriched.category = categorizeOpenSource(enriched);
        return enriched;
      })
    );
  }, [osData]);

  // Unified items sorted LIVE FIRST: React Bits -> Templates -> Live Compiled Open-Source -> Other Catalog
  const ALL_UNIFIED = useMemo(() => {
    const liveOs = openSourceItems.filter(i => i.isLive);
    const catalogOs = openSourceItems.filter(i => !i.isLive);
    return [...ALL_COMPONENTS, ...ALL_TEMPLATES, ...liveOs, ...catalogOs];
  }, [openSourceItems]);

  const totalLiveCount = ALL_COMPONENTS.length + ALL_TEMPLATES.length + LIVE_OS_DEMO_COUNT;

  useEffect(() => {
    localStorage.setItem('rb_selected', JSON.stringify(selected));
  }, [selected]);

  useEffect(() => {
    setPage(1);
  }, [section, query, liveOnly, sourceFilter]);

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
    const tpl = ALL_TEMPLATES.find(t => t.name === key);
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
    } catch {
      notify(`Could not play ${item.name}`);
    } finally {
      window.setTimeout(() => setPlaying(prev => (prev === item.name ? '' : prev)), 350);
    }
  };

  const sectionCounts = useMemo(() => {
    const counts = { Sounds: ALL_SOUNDS.length, 'Get Started': 5 };
    USE_CATEGORIES.forEach(s => {
      if (s.key !== 'Sounds' && s.key !== 'Get Started') {
        counts[s.key] = ALL_UNIFIED.filter(item => item.category === s.key).length;
      }
    });
    return counts;
  }, [ALL_UNIFIED]);

  const isSearching = query.trim().length > 0;

  const sourceOptions = useMemo(() => {
    const map = new Map([
      ['all', 'All Sources'],
      ['reactbits', 'React Uis'],
      ['template', 'Original Templates']
    ]);
    (osData?.sources || []).forEach(s => map.set(s.id, s.name));
    return [...map.entries()];
  }, [osData]);

  const matchesSource = item => {
    if (sourceFilter === 'all') return true;
    if (sourceFilter === 'reactbits') return item.kind === 'reactbits';
    if (sourceFilter === 'template') return item.kind === 'template';
    return item.kind === 'opensource' && item.sourceId === sourceFilter;
  };

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list;
    if (q) {
      list = ALL_UNIFIED.filter(item => {
        const hay = `${item.name} ${item.title || ''} ${item.description || item.desc || ''} ${item.category} ${item.group || ''} ${item.sourceName || ''}`.toLowerCase();
        return hay.includes(q);
      });
    } else if (section === 'Sounds' || section === 'Get Started') {
      return [];
    } else {
      list = ALL_UNIFIED.filter(item => item.category === section);
    }
    list = list.filter(matchesSource);
    if (liveOnly) list = list.filter(i => i.isLive);
    return list;
  }, [ALL_UNIFIED, section, query, liveOnly, sourceFilter]);

  const categoryLiveCount = useMemo(() => {
    if (isSearching) {
      const q = query.trim().toLowerCase();
      return ALL_UNIFIED.filter(i => i.isLive && matchesSource(i) && `${i.name} ${i.title || ''} ${i.description || i.desc || ''} ${i.category}`.toLowerCase().includes(q)).length;
    }
    if (section === 'Sounds' || section === 'Get Started') return 0;
    return ALL_UNIFIED.filter(i => i.category === section && i.isLive && matchesSource(i)).length;
  }, [ALL_UNIFIED, section, query, isSearching, sourceFilter]);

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

  const activePageSize = !isSearching && section === 'Sounds' ? SOUND_PAGE_SIZE : PAGE_SIZE;
  const activeTotal = section === 'Sounds' && !isSearching ? filteredSounds.length : filteredItems.length;
  const totalPages = Math.max(1, Math.ceil(activeTotal / activePageSize));

  const visibleItems = useMemo(() => {
    const start = (page - 1) * activePageSize;
    return filteredItems.slice(start, start + activePageSize);
  }, [filteredItems, page, activePageSize]);

  const visibleSounds = useMemo(() => {
    if (isSearching) return filteredSounds.slice(0, 40);
    const start = (page - 1) * SOUND_PAGE_SIZE;
    return filteredSounds.slice(start, start + SOUND_PAGE_SIZE);
  }, [filteredSounds, page, isSearching]);

  const activeMeta = USE_CATEGORIES.find(s => s.key === section);

  const selectedDeps = useMemo(() => {
    const set = new Set();
    const lookup = [
      ...ALL_COMPONENTS,
      ...ALL_SOUNDS,
      ...openSourceItems.map(i => ({ ...i, name: `${i.sourceId}:${i.name}` }))
    ];
    selected.forEach(name => {
      const found = lookup.find(x => x.name === name);
      (found?.dependencies || []).forEach(d => {
        if (d) set.add(d.split('@').slice(0, d.startsWith('@') ? 2 : 1).join('@'));
      });
    });
    return [...set].sort();
  }, [selected, openSourceItems]);

  const selectAllVisible = () => {
    const names = section === 'Sounds' && !isSearching
      ? visibleSounds.map(s => s.name)
      : visibleItems.map(i => (i.kind === 'opensource' ? `${i.sourceId}:${i.name}` : i.name));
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

  const renderUnifiedCard = item => {
    if (item.kind === 'reactbits') {
      return (
        <LiveCard
          key={`rb:${item.name}`}
          item={item}
          isBackground={item.category === 'Backgrounds'}
          paused={Boolean(previewItem)}
          selected={selected.includes(item.name)}
          onToggleSelect={toggleSelect}
          onExpand={setPreviewItem}
          onCopy={(text, msg) => copyText(text, msg || `Copied "${text}"`)}
          onDownload={handleDownloadOne}
        />
      );
    }

    if (item.kind === 'template') {
      const isSel = selected.includes(item.name);
      const { Component, compact } = item;
      return (
        <article key={`tpl:${item.name}`} className={`item-card tpl-inline-card ${compact ? '' : 'tpl-span-2'} ${isSel ? 'is-selected' : ''}`}>
          <div className="card-head">
            <div>
              <h3>{item.name}</h3>
              <p className="card-desc">{item.desc}</p>
            </div>
            <span className="cat-badge is-live-pill">● Live · {item.group}</span>
          </div>

          <div className={`tpl-preview-frame ${compact ? 'is-compact' : 'is-wide'}`}>
            <ErrorBoundary>
              <Component />
            </ErrorBoundary>
          </div>

          <div className="card-actions">
            <button type="button" className="btn-ghost" onClick={() => copyText(item.name, `Copied "${item.name}"`)}>
              Copy Name
            </button>
            <button type="button" className="btn-ghost" onClick={() => copyText(`import ${item.name} from './templates/${item.name}.jsx';`, `Copied import for ${item.name}!`)}>
              Copy Import
            </button>
            <button type="button" className="btn-ghost" onClick={() => setCodeModalItem({ kind: 'template', name: item.name, dependencies: [], initialTab: 'customize' })}>
              Customize ⤢
            </button>
            <button type="button" className="btn-ghost" onClick={() => setCodeModalItem({ kind: 'template', name: item.name, dependencies: [], initialTab: 'code' })}>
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
    }

    const selKey = `${item.sourceId}:${item.name}`;
    const isSel = selected.includes(selKey);
    const dlRecord = {
      kind: 'opensource',
      name: item.name,
      title: item.title,
      sourceId: item.sourceId,
      sourceName: item.sourceName,
      files: item.files,
      dependencies: item.dependencies,
      cliUrl: item.cliUrl,
      remoteOnly: Boolean(item.remoteOnly)
    };
    return (
      <article key={selKey} className={`item-card os-card ${isSel ? 'is-selected' : ''}`}>
        <OpenSourceStage item={item} />
        <div className="card-head">
          <div>
            <h3>{item.title || item.name}</h3>
            <p className="card-desc">{item.description || item.name}</p>
          </div>
          <span className={`cat-badge ${item.isLive ? 'is-live-pill' : item.mirrorFailed || item.remoteOnly ? 'is-external-pill' : ''}`}>
            {item.isLive ? '● Live' : item.mirrorFailed || item.remoteOnly ? (item.mirrorReason || 'External / 401') : 'Local Self-Hosted'}
          </span>
        </div>

        <div className="card-actions">
          <button type="button" className="btn-ghost" onClick={() => copyText(item.name, `Copied "${item.name}"`)}>
            Copy Name
          </button>
          {item.cliUrl ? (
            <button type="button" className="btn-ghost" onClick={() => copyText(`npx shadcn@latest add ${item.cliUrl}`, `Copied CLI install for ${item.name}!`)}>
              Copy CLI
            </button>
          ) : (
            <button type="button" className="btn-ghost" onClick={() => copyText(`${item.localPath}${item.files?.[0] || item.name}`, 'Copied local path!')}>
              Copy Path
            </button>
          )}
          {item.isLive && (
            <button type="button" className="btn-ghost" onClick={() => setCodeModalItem({ ...dlRecord, initialTab: 'customize' })}>
              Customize ⤢
            </button>
          )}
          <button type="button" className="btn-ghost" onClick={() => setCodeModalItem({ ...dlRecord, initialTab: 'code' })}>
            View Code
          </button>
          <button type="button" className={isSel ? 'btn-selected flex-1' : 'btn-primary flex-1'} onClick={() => toggleSelect(selKey)}>
            {isSel ? '✓ Selected' : '+ Select'}
          </button>
        </div>
        <button type="button" className="btn-download-row" onClick={() => handleDownloadOne(dlRecord)}>
          ⬇ Download Files (.zip)
        </button>
      </article>
    );
  };

  return (
    <div>
      <header className="hero">
        <div className="container">
          <div className="hero-top">
            <div>
              <h1>Animations and Live Gallery &amp; Selector</h1>
              <p>
                Organized by <strong>use case</strong> across every source — live interactive components run right here in your browser with zero external demo redirects.
              </p>
            </div>
            <div className="hero-stats">
              <div className="stat-pill"><strong>{totalLiveCount}</strong> Live Self-Hosted</div>
              <div className="stat-pill"><strong>{ALL_UNIFIED.filter(i => i.category !== 'External').length}</strong> Self-Hosted Items</div>
              <div className="stat-pill"><strong>{ALL_SOUNDS.length}</strong> Sounds</div>
              <div className="stat-pill"><strong>{selected.length}</strong> Selected</div>
            </div>
          </div>

          <nav className="section-tabs" aria-label="Use-case categories">
            {USE_CATEGORIES.map(sec => (
              <button
                key={sec.key}
                type="button"
                className={`cat-pill ${section === sec.key && !isSearching ? 'active' : ''}`}
                onClick={() => {
                  setSection(sec.key);
                  setQuery('');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                {sec.label} <span className="pill-count">{sectionCounts[sec.key] ?? 0}</span>
              </button>
            ))}
          </nav>

          <div className="controls">
            <input
              ref={searchInputRef}
              type="search"
              className="search-box"
              placeholder={`Search all ${ALL_UNIFIED.length} components, templates & ${ALL_SOUNDS.length} sounds by name or use… (press /)`}
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
            {isSearching && (
              <button type="button" className="btn-ghost" onClick={() => setQuery('')}>
                Clear Search
              </button>
            )}
            {(isSearching || (section !== 'Get Started' && section !== 'Sounds')) && (
              <>
                <select
                  className="source-select"
                  aria-label="Filter by source"
                  value={sourceFilter}
                  onChange={e => setSourceFilter(e.target.value)}
                >
                  {sourceOptions.map(([id, label]) => (
                    <option key={id} value={id}>{label}</option>
                  ))}
                </select>
                <button
                  type="button"
                  className={liveOnly ? 'btn-selected' : 'btn-ghost'}
                  onClick={() => setLiveOnly(v => !v)}
                >
                  {liveOnly ? `● Live Only (${categoryLiveCount})` : `Show Live Only (${categoryLiveCount})`}
                </button>
              </>
            )}
            {(isSearching || liveOnly || sourceFilter !== 'all') && (
              <button
                type="button"
                className="btn-ghost"
                onClick={() => { setQuery(''); setLiveOnly(false); setSourceFilter('all'); }}
              >
                Reset
              </button>
            )}
            {section !== 'Get Started' && (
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
                ? `Found ${filteredItems.length} item${filteredItems.length === 1 ? '' : 's'} (${categoryLiveCount} running live here) and ${filteredSounds.length} sound${filteredSounds.length === 1 ? '' : 's'}.`
                : activeMeta?.desc}
            </p>
            {osError && <p className="muted" style={{ fontSize: '0.82rem', color: '#fca5a5' }}>Catalog note: {osError}</p>}
          </div>
          {section !== 'Get Started' && totalPages > 1 && (
            <div className="pager">
              <button type="button" className="btn-ghost" disabled={page === 1} onClick={() => setPage(p => Math.max(1, p - 1))}>
                ← Prev
              </button>
              <span>Page {page} of {totalPages} ({activeTotal} items)</span>
              <button type="button" className="btn-ghost" disabled={page === totalPages} onClick={() => setPage(p => Math.min(totalPages, p + 1))}>
                Next →
              </button>
            </div>
          )}
        </div>

        {section === 'Get Started' && !isSearching ? (
          <GetStartedView
            totalComponents={ALL_COMPONENTS.length}
            totalSounds={ALL_SOUNDS.length}
            onCopy={(text, msg) => copyText(text, msg || 'Copied!')}
          />
        ) : section === 'Sounds' && !isSearching ? (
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
                <button type="button" className="btn-ghost" disabled={page === 1} onClick={() => { setPage(p => Math.max(1, p - 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                  ← Prev Page
                </button>
                <span>Page {page} of {totalPages} ({activeTotal} sounds)</span>
                <button type="button" className="btn-ghost" disabled={page === totalPages} onClick={() => { setPage(p => Math.min(totalPages, p + 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                  Next Page →
                </button>
              </div>
            )}
          </>
        ) : visibleItems.length === 0 && (!isSearching || filteredSounds.length === 0) ? (
          <div className="preview-fallback" style={{ margin: '48px auto' }}>
            <h4>{osLoading ? 'Loading catalog…' : 'No matching items'}</h4>
            <p>
              {osLoading
                ? 'Loading additional components into this category…'
                : liveOnly
                ? 'Try turning off "Live Only" or clearing your search.'
                : 'Nothing matched your filter.'}
            </p>
            {(isSearching || liveOnly) && (
              <button type="button" className="btn-primary" onClick={() => { setQuery(''); setLiveOnly(false); }}>
                Reset Filters
              </button>
            )}
          </div>
        ) : (
          <>
            {visibleItems.length > 0 && (
              <div className={`unified-grid ${section === 'Backgrounds' && !isSearching ? 'is-bg' : ''}`}>
                {visibleItems.map(renderUnifiedCard)}
              </div>
            )}

            {totalPages > 1 && (
              <div className="pager pager-bottom">
                <button type="button" className="btn-ghost" disabled={page === 1} onClick={() => { setPage(p => Math.max(1, p - 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                  ← Prev Page
                </button>
                <span>Page {page} of {totalPages} ({activeTotal} items)</span>
                <button type="button" className="btn-ghost" disabled={page === totalPages} onClick={() => { setPage(p => Math.min(totalPages, p + 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                  Next Page →
                </button>
              </div>
            )}

            {isSearching && filteredSounds.length > 0 && (
              <div style={{ marginTop: 36 }}>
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

      {showTop && (
        <button
          type="button"
          className="scroll-top-btn"
          aria-label="Scroll back to top"
          title="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          ↑ Top
        </button>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
