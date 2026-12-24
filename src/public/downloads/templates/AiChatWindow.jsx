import { useState } from 'react';
import './templates.css';

const QUICK = ['Summarize this page', 'Write a React hook', 'Explain WebGL shaders'];

export default function AiChatWindow() {
  const [messages, setMessages] = useState([
    { id: 1, role: 'assistant', text: 'Hey! Ask me anything or tap a quick prompt below to preview a live reply.' }
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);

  const send = text => {
    const clean = text.trim();
    if (!clean || typing) return;
    setMessages(prev => [...prev, { id: Date.now(), role: 'user', text: clean }]);
    setInput('');
    setTyping(true);
    window.setTimeout(() => {
      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'assistant',
          text: `Sample response for "${clean}" — styled with clean bubbles, typing pulse, and zero dependencies.`
        }
      ]);
      setTyping(false);
    }, 650);
  };

  return (
    <div className="tpl-card tpl-ai-chat">
      <div className="tpl-ai-msgs">
        {messages.map(m => (
          <div key={m.id} className={`tpl-ai-msg role-${m.role}`}>
            <span>{m.text}</span>
          </div>
        ))}
        {typing && (
          <div className="tpl-ai-msg role-assistant tpl-ai-typing">
            <i /><i /><i />
          </div>
        )}
      </div>

      <div className="tpl-ai-quick">
        {QUICK.map(q => (
          <button key={q} type="button" onClick={() => send(q)}>
            {q}
          </button>
        ))}
      </div>

      <form
        className="tpl-ai-form"
        onSubmit={e => {
          e.preventDefault();
          send(input);
        }}
      >
        <input
          type="text"
          className="tpl-input"
          placeholder="Message assistant…"
          value={input}
          onChange={e => setInput(e.target.value)}
        />
        <button type="submit" className="tpl-btn tpl-btn-primary" disabled={typing}>
          Send
        </button>
      </form>
    </div>
  );
}
