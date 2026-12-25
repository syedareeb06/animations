function cleanDep(dep) {
  if (!dep) return '';
  return dep.split('@').slice(0, dep.startsWith('@') ? 2 : 1).join('@');
}

function triggerBlobDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

async function fetchText(relPath) {
  const res = await fetch(relPath);
  if (!res.ok) throw new Error(`Failed to fetch ${relPath} (${res.status})`);
  return res.text();
}

function buildEntriesForRecord(rec) {
  const out = [];
  if (rec.kind === 'reactbits') {
    for (const f of rec.files || []) {
      const base = f.split('/').pop();
      out.push({
        url: `./downloads/reactbits/${base}`,
        zipPath: `components/${base}`
      });
    }
  } else if (rec.kind === 'sound') {
    for (const f of rec.files || []) {
      const base = f.split('/').pop();
      out.push({
        url: `./downloads/sounds/${base}`,
        zipPath: `sounds/${base}`
      });
    }
    out.push({
      url: './downloads/sounds/react-bits-sound.js',
      zipPath: 'sounds/react-bits-sound.js'
    });
  } else if (rec.kind === 'template') {
    out.push({
      url: `./downloads/templates/${rec.name}.jsx`,
      zipPath: `templates/${rec.name}.jsx`
    });
    out.push({
      url: './downloads/templates/templates.css',
      zipPath: 'templates/templates.css'
    });
  } else if (rec.kind === 'opensource') {
    const PER_ITEM_SOURCES = new Set(['animate-ui', 'smoothui', 'bundui', 'kibo-ui']);
    const useSubdir = PER_ITEM_SOURCES.has(rec.sourceId);
    for (const f of rec.files || []) {
      const base = f.split('/').pop();
      out.push({
        url: useSubdir
          ? `./downloads/opensource/${rec.sourceId}/${rec.name}/${base}`
          : `./downloads/opensource/${rec.sourceId}/${base}`,
        fallbackUrl: useSubdir ? `./downloads/opensource/${rec.sourceId}/${base}` : undefined,
        zipPath: `opensource/${rec.sourceId}/${rec.name}/${base}`
      });
    }
  }
  return out;
}

function buildReadme(records, deps) {
  const lines = [
    'Animations and Live Gallery & Selector — Downloaded Bundle',
    '==========================================================',
    `Items included: ${records.length}`,
    ''
  ];

  const byKind = {
    reactbits: records.filter(r => r.kind === 'reactbits'),
    template: records.filter(r => r.kind === 'template'),
    sound: records.filter(r => r.kind === 'sound'),
    opensource: records.filter(r => r.kind === 'opensource')
  };

  if (byKind.reactbits.length) {
    lines.push('React Uis Components (components/):');
    byKind.reactbits.forEach(r => lines.push(`  - ${r.name}`));
    lines.push('');
  }
  if (byKind.template.length) {
    lines.push('Original Templates & Charts (templates/):');
    byKind.template.forEach(r => lines.push(`  - ${r.name}.jsx (uses shared templates.css)`));
    lines.push('');
  }
  if (byKind.sound.length) {
    lines.push('UI Sounds (sounds/):');
    byKind.sound.forEach(r => lines.push(`  - ${r.name}`));
    lines.push('  (Includes react-bits-sound.js engine helper)');
    lines.push('');
  }
  if (byKind.opensource.length) {
    lines.push('Open-Source Components (opensource/):');
    byKind.opensource.forEach(r => lines.push(`  - ${r.sourceName}: ${r.title || r.name}`));
    lines.push('');
  }

  lines.push('Install Required Dependencies:');
  lines.push(deps.length ? `  npm install ${deps.join(' ')}` : '  (None required!)');
  lines.push('');
  lines.push('License Notes:');
  lines.push('  - React Uis free items: MIT + Commons Clause (usable in personal/commercial projects; do not resell as a competing library).');
  lines.push('  - Original templates: free to use and customize in your projects.');
  lines.push('  - Open-source items: retain original upstream licenses (Magic UI, Motion Primitives, Aceternity UI).');
  return lines.join('\n');
}

async function fetchRemoteRegistryFiles(rec) {
  const res = await fetch(rec.cliUrl);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const files = Array.isArray(data.files) ? data.files : [];
  return files
    .filter(f => typeof f.content === 'string' && f.path)
    .map(f => ({
      zipPath: `opensource/${rec.sourceId}/${f.path.split('/').pop()}`,
      content: f.content
    }));
}

export async function downloadBundle(records, zipName = 'animations-bundle.zip') {
  if (!records || records.length === 0) throw new Error('No items selected to download.');
  const { default: JSZip } = await import('jszip');
  const zip = new JSZip();

  const seenPaths = new Set();
  const depsSet = new Set();
  const tasks = [];
  const remoteRecs = [];

  for (const rec of records) {
    (rec.dependencies || []).forEach(d => {
      const cleaned = cleanDep(d);
      if (cleaned) depsSet.add(cleaned);
    });
    if (rec.remoteOnly && rec.cliUrl) {
      remoteRecs.push(rec);
      continue;
    }
    for (const entry of buildEntriesForRecord(rec)) {
      if (seenPaths.has(entry.zipPath)) continue;
      seenPaths.add(entry.zipPath);
      tasks.push(entry);
    }
  }

  let fileCount = 0;
  await Promise.all([
    ...tasks.map(async entry => {
      let text;
      try {
        text = await fetchText(entry.url);
      } catch (err) {
        if (entry.fallbackUrl) text = await fetchText(entry.fallbackUrl);
        else throw err;
      }
      zip.file(entry.zipPath, text);
      fileCount += 1;
    }),
    ...remoteRecs.map(async rec => {
      const remoteFiles = await fetchRemoteRegistryFiles(rec);
      for (const rf of remoteFiles) {
        if (seenPaths.has(rf.zipPath)) continue;
        seenPaths.add(rf.zipPath);
        zip.file(rf.zipPath, rf.content);
        fileCount += 1;
      }
    })
  ]);

  if (fileCount === 0) {
    throw new Error('Upstream returned no downloadable files — use Copy CLI instead.');
  }

  const deps = [...depsSet].sort();
  zip.file('README.txt', buildReadme(records, deps));

  const blob = await zip.generateAsync({ type: 'blob' });
  triggerBlobDownload(blob, zipName);
  return { fileCount, deps };
}

export function downloadSingleItem(rec) {
  const safeName = (rec.name || 'component').replace(/[^a-zA-Z0-9_-]/g, '-');
  return downloadBundle([rec], `${safeName}.zip`);
}
