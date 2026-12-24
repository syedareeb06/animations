import { useState } from 'react';
import './templates.css';

export default function SocialFeedCard() {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [shared, setShared] = useState(false);
  const [showReply, setShowReply] = useState(false);
  const [replies, setReplies] = useState(['Looks crisp!']);
  const [draft, setDraft] = useState('');

  const submitReply = e => {
    e.preventDefault();
    if (!draft.trim()) return;
    setReplies(prev => [...prev, draft.trim()]);
    setDraft('');
  };

  return (
    <article className="tpl-card tpl-social-card">
      <div className="tpl-skel-row">
        <div className="tpl-skel-ava-real">SA</div>
        <div style={{ flex: 1 }}>
          <strong style={{ display: 'block', fontSize: '0.92rem' }}>Syed Areeb</strong>
          <small style={{ color: '#94a3b8', fontSize: '0.76rem' }}>@syedareeb06 · 12m ago</small>
        </div>
        <button type="button" className="tpl-link-btn" onClick={() => setSaved(s => !s)}>
          {saved ? '★ Saved' : '☆ Save'}
        </button>
      </div>

      <p className="tpl-social-text">
        Just wrapped up 80 original live React + CSS components alongside 242 React Bits animations and 18 free open-source registries.
      </p>

      <div className="tpl-social-actions">
        <button type="button" className={liked ? 'active' : ''} onClick={() => setLiked(l => !l)}>
          {liked ? '♥' : '♡'} {128 + (liked ? 1 : 0)}
        </button>
        <button type="button" onClick={() => setShowReply(r => !r)}>
          💬 {replies.length}
        </button>
        <button
          type="button"
          onClick={() => {
            setShared(true);
            window.setTimeout(() => setShared(false), 1500);
          }}
        >
          {shared ? '✓ Copied link' : '↗ Share'}
        </button>
      </div>

      {showReply && (
        <div className="tpl-social-replies">
          {replies.map((r, i) => (
            <div key={i} className="tpl-social-reply">{r}</div>
          ))}
          <form className="tpl-ai-form" onSubmit={submitReply}>
            <input
              type="text"
              className="tpl-input"
              placeholder="Write a reply…"
              value={draft}
              onChange={e => setDraft(e.target.value)}
            />
            <button type="submit" className="tpl-btn tpl-btn-primary" style={{ padding: '7px 12px', fontSize: '0.8rem' }}>
              Post
            </button>
          </form>
        </div>
      )}
    </article>
  );
}
