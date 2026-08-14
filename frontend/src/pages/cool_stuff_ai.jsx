import React, { useState, useRef, useEffect } from 'react';
import './cool_stuff_ai.css';

const SUGGESTED = [
  'Tell me about Riya',
  'What projects has she built?',
  'What are her skills?',
  'What is her experience?',
  'What are her achievements?',
];

function formatMessage(text) {
  // Convert markdown-ish formatting to JSX-friendly HTML string
  const lines = text.split('\n');
  return lines.map((line, i) => {
    // Bold: **text**
    line = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    // Italic: *text*
    line = line.replace(/\*(.*?)\*/g, '<em>$1</em>');
    // Bullet
    if (line.trim().startsWith('- ') || line.trim().startsWith('• ')) {
      return <li key={i} dangerouslySetInnerHTML={{ __html: line.replace(/^[\s]*[-•]\s/, '') }} />;
    }
    // Numbered list
    if (/^\s*\d+\.\s/.test(line)) {
      return <li key={i} className="ai-numbered" dangerouslySetInnerHTML={{ __html: line.replace(/^\s*\d+\.\s/, '') }} />;
    }
    // Heading: ## or ###
    if (line.startsWith('### ')) {
      return <h4 key={i} dangerouslySetInnerHTML={{ __html: line.replace('### ', '') }} />;
    }
    if (line.startsWith('## ')) {
      return <h3 key={i} dangerouslySetInnerHTML={{ __html: line.replace('## ', '') }} />;
    }
    // Empty line
    if (line.trim() === '') return <br key={i} />;
    return <p key={i} dangerouslySetInnerHTML={{ __html: line }} />;
  });
}

function AiPage() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  async function sendMessage(text) {
    const question = (text || input).trim();
    if (!question || loading) return;

    setInput('');
    setError('');
    setMessages(prev => [...prev, { role: 'user', text: question }]);
    setLoading(true);

    try {
      const baseUrl = import.meta.env.VITE_API_URL || 'https://portfo1.onrender.com';
      const res = await fetch(`${baseUrl}/api/ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: question }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong.');
      }

      setMessages(prev => [...prev, { role: 'ai', text: data.reply }]);
    } catch (err) {
      setError(err.message || 'Could not reach the AI. Try again.');
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <main className="ai-page">
      {/* ── Header ── */}
      <header className="ai-header">
        <a className="ai-mark" href="#/" aria-label="Return home">
          RIYA CHHEDA
        </a>
        <p className="ai-page-label">COOL STUFF / AI /03</p>
      </header>

      {/* ── Intro ── */}
      <section className="ai-intro-section">
        <div className="ai-intro-text">
          <p className="ai-eyebrow">Ask anything</p>
          <h1>Chat with my AI</h1>
          <p className="ai-subtitle">
            Powered by Gemini · Knows everything about me · Might also be a little sarcastic
          </p>
        </div>
      </section>

      {/* ── Chat Shell ── */}
      <section className="ai-chat-section" aria-label="AI Chat">
        <div className="ai-chat-shell">

          {/* ── Messages ── */}
          <div className="ai-messages" aria-live="polite" aria-label="Chat messages">
            {messages.length === 0 && !loading && (
              <div className="ai-empty-state">
                <span className="ai-empty-icon">✦</span>
                <p>Ask me anything about Riya's background, projects, skills, or experience.</p>
              </div>
            )}

            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`ai-bubble-wrap ${msg.role === 'user' ? 'ai-bubble-user-wrap' : 'ai-bubble-ai-wrap'}`}
              >
                {msg.role === 'ai' && (
                  <span className="ai-avatar" aria-hidden="true">✦</span>
                )}
                <div className={`ai-bubble ${msg.role === 'user' ? 'ai-bubble-user' : 'ai-bubble-ai'}`}>
                  {msg.role === 'ai' ? (
                    <div className="ai-bubble-content">
                      {formatMessage(msg.text)}
                    </div>
                  ) : (
                    <p>{msg.text}</p>
                  )}
                </div>
                {msg.role === 'user' && (
                  <span className="ai-user-avatar" aria-hidden="true">you</span>
                )}
              </div>
            ))}

            {loading && (
              <div className="ai-bubble-wrap ai-bubble-ai-wrap">
                <span className="ai-avatar" aria-hidden="true">✦</span>
                <div className="ai-bubble ai-bubble-ai ai-bubble-thinking">
                  <span className="ai-dot" />
                  <span className="ai-dot" />
                  <span className="ai-dot" />
                </div>
              </div>
            )}

            {error && (
              <div className="ai-error-msg" role="alert">
                {error}
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* ── Suggestions ── */}
          {messages.length === 0 && (
            <div className="ai-suggestions" aria-label="Suggested questions">
              {SUGGESTED.map((s) => (
                <button
                  key={s}
                  className="ai-suggestion-chip"
                  type="button"
                  onClick={() => sendMessage(s)}
                  disabled={loading}
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* ── Input ── */}
          <form
            className="ai-input-row"
            onSubmit={(e) => { e.preventDefault(); sendMessage(); }}
            aria-label="Ask a question"
          >
            <textarea
              ref={inputRef}
              id="ai-input"
              className="ai-input"
              placeholder="Ask me anything about Riya..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              rows={1}
              disabled={loading}
              aria-label="Your question"
            />
            <button
              className="ai-send-btn"
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
            >
              {loading ? (
                <span className="ai-send-spinner" />
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              )}
            </button>
          </form>

          <p className="ai-disclaimer">
            AI can make mistakes. Double-check important info.
          </p>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="ai-footer">
        <a href="#/">Back to Home</a>
        <span>Riya Chheda / AI</span>
      </footer>
    </main>
  );
}

export default AiPage;
