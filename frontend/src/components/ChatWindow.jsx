import { useRef, useEffect } from 'react';
import MessageBubble from './MessageBubble';
import { MessageSquare } from 'lucide-react';

export default function ChatWindow({ messages, isTyping }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  /* Decide if avatar should show: first in a run of same-role messages */
  const shouldShowAvatar = (msg, idx) => {
    if (msg.role === 'user') return false;
    if (idx === 0) return true;
    return messages[idx - 1].role !== msg.role;
  };

  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: '24px 28px' }}>
      {messages.length === 0 && (
        <div
          className="animate-fade-in"
          style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            justifyContent: 'center', height: '100%', textAlign: 'center',
          }}
        >
          <div style={{
            width: 56, height: 56, borderRadius: 14,
            background: 'var(--accent-light)', display: 'flex',
            alignItems: 'center', justifyContent: 'center', marginBottom: 20,
          }}>
            <MessageSquare size={26} color="var(--accent-text)" strokeWidth={1.8} />
          </div>

          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 6, color: 'var(--text-primary)' }}>
            Start a conversation
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 380, fontSize: 14, lineHeight: 1.6 }}>
            Tell me about your background, skills, and career goals.
            I'll help you build a personalized roadmap.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginTop: 24 }}>
            {['My background', 'My skills', 'Career goals', 'Upload resume'].map((t) => (
              <span key={t} className="badge badge-primary" style={{ padding: '6px 14px', fontSize: 12, cursor: 'default' }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {messages.map((msg, i) => {
          const prevRole = i > 0 ? messages[i - 1].role : null;
          const isNewGroup = msg.role !== prevRole;

          return (
            <div key={i} style={{ marginTop: isNewGroup && i > 0 ? 16 : 0 }}>
              <MessageBubble message={msg} showAvatar={shouldShowAvatar(msg, i)} />
            </div>
          );
        })}
      </div>

      {isTyping && (
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, marginTop: 16 }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
            background: 'var(--accent)', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
          <div className="typing-indicator">
            <span /><span /><span />
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
