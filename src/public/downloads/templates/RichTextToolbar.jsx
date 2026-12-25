import { useMemo, useState } from 'react';
import './templates.css';

export default function RichTextToolbar() {
  const [text, setText] = useState(
    'Design crisp, responsive interfaces with zero external editor bloat and instant live formatting.'
  );
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);
  const [underline, setUnderline] = useState(false);
  const [code, setCode] = useState(false);
  const [quote, setQuote] = useState(false);
  const [align, setAlign] = useState('left');

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    return { words, chars: text.length };
  }, [text]);

  const previewStyle = {
    fontWeight: bold ? 700 : 400,
    fontStyle: italic ? 'italic' : 'normal',
    textDecoration: underline ? 'underline' : 'none',
    fontFamily: code ? 'ui-monospace, SFMono-Regular, Menlo, monospace' : 'inherit',
    textAlign: align
  };

  return (
    <div className="tpl-card tpl-rt-card">
      <div className="tpl-rt-toolbar" role="toolbar" aria-label="Text formatting">
        <button type="button" className={`tpl-rt-btn ${bold ? 'active' : ''}`} onClick={() => setBold(v => !v)} title="Bold">
          <strong>B</strong>
        </button>
        <button type="button" className={`tpl-rt-btn ${italic ? 'active' : ''}`} onClick={() => setItalic(v => !v)} title="Italic">
          <em>I</em>
        </button>
        <button type="button" className={`tpl-rt-btn ${underline ? 'active' : ''}`} onClick={() => setUnderline(v => !v)} title="Underline">
          <span style={{ textDecoration: 'underline' }}>U</span>
        </button>
        <button type="button" className={`tpl-rt-btn ${code ? 'active' : ''}`} onClick={() => setCode(v => !v)} title="Monospace">
          {'</>'}
        </button>
        <button type="button" className={`tpl-rt-btn ${quote ? 'active' : ''}`} onClick={() => setQuote(v => !v)} title="Blockquote">
          “”
        </button>
        <span className="tpl-rt-sep" />
        {['left', 'center', 'right'].map(dir => (
          <button
            key={dir}
            type="button"
            className={`tpl-rt-btn ${align === dir ? 'active' : ''}`}
            onClick={() => setAlign(dir)}
            title={`Align ${dir}`}
          >
            {dir === 'left' ? '≡L' : dir === 'center' ? '≡C' : '≡R'}
          </button>
        ))}
      </div>

      <textarea
        className="tpl-rt-input"
        rows={2}
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Type something to format..."
      />

      <div className={`tpl-rt-preview ${quote ? 'is-quote' : ''}`} style={previewStyle}>
        {text || 'Live preview appears here...'}
      </div>

      <div className="tpl-rt-foot">
        <span>{stats.words} words · {stats.chars} chars</span>
        <button
          type="button"
          className="tpl-tf-reset"
          onClick={() => {
            setBold(false);
            setItalic(false);
            setUnderline(false);
            setCode(false);
            setQuote(false);
            setAlign('left');
          }}
        >
          Clear styles
        </button>
      </div>
    </div>
  );
}
