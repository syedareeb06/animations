import { useRef, useState } from 'react';
import './templates.css';

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function FileDropzone({ acceptLabel = 'PNG, JPG, PDF, SVG up to 10 MB' }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState([
    { id: 'demo-1', name: 'hero-banner.webp', size: 248320, progress: 100 }
  ]);

  const ingest = fileList => {
    const incoming = Array.from(fileList || []).map(f => ({
      id: `${f.name}-${Date.now()}-${Math.random()}`,
      name: f.name,
      size: f.size || 1024,
      progress: 100
    }));
    if (incoming.length) setFiles(prev => [...incoming, ...prev]);
  };

  return (
    <div className="tpl-card tpl-chart-card">
      <div
        className={`tpl-dropzone ${dragging ? 'is-dragging' : ''}`}
        onDragOver={e => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={e => {
          e.preventDefault();
          setDragging(false);
          ingest(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={e => {
          if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click();
        }}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          hidden
          onChange={e => ingest(e.target.files)}
        />
        <div className="tpl-drop-ico" aria-hidden="true">↑</div>
        <strong>Drop files here or click to browse</strong>
        <span>{acceptLabel}</span>
      </div>

      {files.length > 0 && (
        <ul className="tpl-file-list">
          {files.map(file => (
            <li key={file.id} className="tpl-file-item">
              <div className="tpl-file-meta">
                <strong>{file.name}</strong>
                <span>{formatBytes(file.size)}</span>
              </div>
              <div className="tpl-file-track">
                <div className="tpl-file-fill" style={{ width: `${file.progress}%` }} />
              </div>
              <button
                type="button"
                className="tpl-link-btn"
                onClick={() => setFiles(prev => prev.filter(f => f.id !== file.id))}
                aria-label={`Remove ${file.name}`}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
