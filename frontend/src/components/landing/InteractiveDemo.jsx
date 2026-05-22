import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

const PROMPTS = [
  {
    q: "I'm a CS grad but don't know what role fits me.",
    a: "Great starting point. From what you said, you sound exploratory — and that's a strength, not a problem. Let me ask: when you build a project, do you get excited by how it looks, how it works under the hood, or how it scales? That single answer narrows you toward frontend, backend, or systems work."
  },
  {
    q: "I have 5 years in marketing and want to switch to product.",
    a: "Career changes look scarier than they are when you map the bridges. Marketing → Product is one of the cleanest transitions: you already understand customers, messaging, and metrics. The gap is usually technical fluency and prioritization frameworks. Let's audit what you already have."
  },
  {
    q: "I'm in college and don't know what to major in.",
    a: "Forget the major question for a second. Tell me three things you lose track of time doing — anything, not just academic. Your brain is telling you something with that. Once we have the pattern, we'll work backward to majors that match it."
  },
];

export default function InteractiveDemo() {
  const [selected, setSelected] = useState(null);

  return (
    <div style={{
      background: 'var(--bg-white)',
      border: '1px solid var(--landing-card-border)',
      borderRadius: 20,
      padding: 32,
      boxShadow: 'var(--shadow-md)',
    }}>
      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          padding: '5px 12px', borderRadius: 9999,
          background: 'var(--accent-light)', color: 'var(--accent-text)',
          fontSize: 12, fontWeight: 600, marginBottom: 12,
        }}>
          <Sparkles size={12} /> Try it now
        </div>
        <h3 style={{
          fontSize: 24, fontWeight: 800, color: 'var(--text-primary)',
          letterSpacing: -0.3, marginBottom: 6,
        }}>
          Pick a scenario, see how the AI responds
        </h3>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
          A taste of the real conversation — no sign-up.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: 12, marginBottom: 24,
      }}>
        {PROMPTS.map((p, i) => {
          const active = selected === i;
          return (
            <button
              key={i}
              onClick={() => setSelected(active ? null : i)}
              style={{
                textAlign: 'left',
                padding: '16px 18px',
                background: active ? 'var(--accent-light)' : 'var(--bg-page)',
                border: `1.5px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
                borderRadius: 12,
                cursor: 'pointer',
                fontFamily: "'DM Sans', sans-serif",
                color: 'var(--text-primary)',
                fontSize: 13, fontWeight: 500, lineHeight: 1.5,
                transition: 'all 0.15s ease',
              }}
            >
              "{p.q}"
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {selected !== null && (
          <motion.div
            key={selected}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            style={{
              background: 'var(--accent-light)',
              border: '1px solid var(--accent)',
              borderRadius: 12,
              padding: '18px 22px',
              display: 'flex', gap: 14,
            }}
          >
            <div style={{
              flexShrink: 0,
              width: 32, height: 32, borderRadius: 8,
              background: 'var(--accent)', color: '#FFFFFF',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Sparkles size={15} />
            </div>
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent-text)', textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 6 }}>
                CareerAI
              </p>
              <p style={{ fontSize: 14, lineHeight: 1.65, color: 'var(--text-primary)' }}>
                {PROMPTS[selected].a}
              </p>
              <div style={{
                marginTop: 14, fontSize: 12, color: 'var(--text-secondary)',
                display: 'inline-flex', alignItems: 'center', gap: 4,
              }}>
                Want the full conversation? <a href="/login" style={{ color: 'var(--accent-text)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 3 }}>Start free <ArrowRight size={12} /></a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
