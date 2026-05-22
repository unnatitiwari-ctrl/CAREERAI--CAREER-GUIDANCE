import { useEffect, useState, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const SCRIPT = [
  { role: 'ai', text: "Hi — I'm your career mentor. What's on your mind lately?" },
  { role: 'user', text: "I just finished my CS degree but I'm not sure what to focus on." },
  { role: 'ai', text: "Totally normal — let's untangle that. What part of CS made you feel most alive: building things, breaking them, or understanding them?" },
  { role: 'user', text: "Definitely building. I loved my web dev classes." },
  { role: 'ai', text: "Great signal. I'm picking up creativity + hands-on motivation. Want me to sketch a roadmap toward frontend or full-stack roles?" },
];

const TYPE_SPEED = 18;
const PAUSE_AFTER = 1100;

export default function ChatPreviewDemo() {
  const [messages, setMessages] = useState([]);
  const [typingText, setTypingText] = useState('');
  const [typingRole, setTypingRole] = useState(null);
  const reduce = useReducedMotion();
  const scrollRef = useRef(null);
  const cancelRef = useRef(false);

  useEffect(() => {
    cancelRef.current = false;
    let cancelled = false;

    async function run() {
      while (!cancelled) {
        setMessages([]);
        setTypingText('');
        setTypingRole(null);
        for (let i = 0; i < SCRIPT.length; i++) {
          if (cancelled) return;
          const msg = SCRIPT[i];
          setTypingRole(msg.role);
          if (reduce) {
            setMessages(m => [...m, msg]);
            setTypingRole(null);
            await wait(600);
            continue;
          }
          for (let c = 1; c <= msg.text.length; c++) {
            if (cancelled) return;
            setTypingText(msg.text.slice(0, c));
            await wait(TYPE_SPEED);
          }
          setMessages(m => [...m, msg]);
          setTypingText('');
          setTypingRole(null);
          await wait(PAUSE_AFTER);
        }
        await wait(2000);
      }
    }
    run();

    return () => { cancelled = true; };
  }, [reduce]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typingText]);

  return (
    <div style={{
      width: '100%', maxWidth: 480,
      background: 'var(--bg-white)',
      borderRadius: 16,
      border: '1px solid var(--landing-card-border)',
      boxShadow: 'var(--shadow-lg)',
      overflow: 'hidden',
    }}>
      {/* Window chrome */}
      <div style={{
        padding: '12px 16px',
        borderBottom: '1px solid var(--border-light)',
        display: 'flex', alignItems: 'center', gap: 10,
        background: 'var(--bg-page)',
      }}>
        <div style={{ display: 'flex', gap: 5 }}>
          <span style={dot('#FF5F57')} />
          <span style={dot('#FEBC2E')} />
          <span style={dot('#28C840')} />
        </div>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 5,
          padding: '3px 10px', borderRadius: 9999,
          background: 'var(--accent-light)', color: 'var(--accent-text)',
          fontSize: 11, fontWeight: 600, marginLeft: 6,
        }}>
          <Sparkles size={10} /> CareerAI · Live demo
        </div>
      </div>

      {/* Chat body */}
      <div ref={scrollRef} style={{
        padding: 18,
        minHeight: 360, maxHeight: 360,
        overflowY: 'auto',
        display: 'flex', flexDirection: 'column', gap: 10,
        background: 'var(--bg-white)',
      }}>
        {messages.map((m, i) => (
          <Bubble key={i} role={m.role} text={m.text} />
        ))}
        {typingRole && typingText && (
          <Bubble role={typingRole} text={typingText} typing />
        )}
      </div>

      {/* Input shell (decorative) */}
      <div style={{
        padding: '12px 16px',
        borderTop: '1px solid var(--border-light)',
        background: 'var(--bg-page)',
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <div style={{
          flex: 1, padding: '8px 14px',
          background: 'var(--bg-white)',
          border: '1px solid var(--border)',
          borderRadius: 8,
          fontSize: 12, color: 'var(--text-muted)',
        }}>
          Type your message…
        </div>
        <div style={{
          width: 30, height: 30, borderRadius: 7,
          background: 'var(--accent)', opacity: 0.5,
        }} />
      </div>
    </div>
  );
}

function Bubble({ role, text, typing }) {
  const isUser = role === 'user';
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      style={{
        alignSelf: isUser ? 'flex-end' : 'flex-start',
        maxWidth: '85%',
        padding: '9px 14px',
        borderRadius: 14,
        background: isUser ? 'var(--bg-user-msg)' : 'var(--bg-ai-msg)',
        color: isUser ? '#FFFFFF' : 'var(--text-primary)',
        fontSize: 13, lineHeight: 1.55,
      }}
      className={typing ? 'caret' : ''}
    >
      {text}
    </motion.div>
  );
}

const dot = (c) => ({ width: 10, height: 10, borderRadius: '50%', background: c });

function wait(ms) { return new Promise(res => setTimeout(res, ms)); }
