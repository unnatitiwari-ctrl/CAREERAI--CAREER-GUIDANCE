import { useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function InputBar({ onSend, disabled }) {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (!text.trim() || disabled) return;
    onSend(text.trim());
    setText('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  const canSend = text.trim() && !disabled;

  return (
    <div style={{
      padding: '12px 20px 16px',
      borderTop: '1px solid var(--border)',
      background: 'var(--bg-white)',
      display: 'flex', alignItems: 'center', gap: 10,
    }}>
      {/* Input */}
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask anything about your career..."
        disabled={disabled}
        style={{
          flex: 1, padding: '10px 16px',
          background: 'var(--bg-input)',
          border: '1px solid var(--border)',
          borderRadius: 9999,
          color: 'var(--text-primary)',
          fontSize: 14, fontFamily: "'DM Sans', sans-serif",
          outline: 'none', transition: 'all 0.15s ease',
        }}
        onFocus={(e) => { e.target.style.borderColor = 'var(--accent)'; }}
        onBlur={(e) => { e.target.style.borderColor = 'var(--border)'; }}
      />

      {/* Send */}
      <button
        onClick={handleSend}
        disabled={!canSend}
        style={{
          width: 36, height: 36, borderRadius: 9999,
          border: 'none',
          background: canSend ? 'var(--accent)' : 'var(--bg-hover)',
          color: canSend ? '#FFFFFF' : 'var(--text-muted)',
          cursor: canSend ? 'pointer' : 'default',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.15s ease', flexShrink: 0,
        }}
      >
        <ArrowUp size={18} strokeWidth={2.2} />
      </button>
    </div>
  );
}
