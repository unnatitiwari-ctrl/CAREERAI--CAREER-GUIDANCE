export default function MessageBubble({ message, showAvatar }) {
  const isUser = message.role === 'user';

  return (
    <div
      className="animate-fade-in"
      style={{
        display: 'flex',
        justifyContent: isUser ? 'flex-end' : 'flex-start',
        paddingLeft: !isUser && !showAvatar ? 42 : 0,
      }}
    >
      <div style={{ display: 'flex', gap: 10, maxWidth: isUser ? '60%' : '65%', alignItems: 'flex-end' }}>
        {/* AI avatar — only on first message in a group */}
        {!isUser && showAvatar && (
          <div style={{
            width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
            background: 'var(--accent)', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
        )}

        <div
          style={{
            padding: '10px 16px',
            borderRadius: isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
            background: isUser ? 'var(--bg-user-msg)' : 'var(--bg-ai-msg)',
            color: isUser ? 'var(--text-inverse)' : 'var(--text-primary)',
            fontSize: 14,
            lineHeight: 1.6,
            wordBreak: 'break-word',
          }}
        >
          {message.content.split('\n').map((line, i) => {
            let html = line
              .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
              .replace(/\*(.*?)\*/g, '<em>$1</em>');

            if (!line.trim()) return <br key={i} />;
            return (
              <p key={i} style={{ margin: '2px 0' }} dangerouslySetInnerHTML={{ __html: html }} />
            );
          })}
        </div>
      </div>
    </div>
  );
}
