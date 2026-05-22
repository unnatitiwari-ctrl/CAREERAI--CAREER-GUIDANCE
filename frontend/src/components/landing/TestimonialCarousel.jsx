import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export default function TestimonialCarousel({ items, interval = 6000 }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (paused || reduce) return;
    const id = setInterval(() => setIndex(i => (i + 1) % items.length), interval);
    return () => clearInterval(id);
  }, [paused, reduce, interval, items.length]);

  const t = items[index];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      style={{
        position: 'relative',
        maxWidth: 760, margin: '0 auto',
        background: 'var(--bg-white)',
        border: '1px solid var(--landing-card-border)',
        borderRadius: 16,
        padding: '40px 48px 32px',
        boxShadow: 'var(--shadow-md)',
        overflow: 'hidden',
      }}
    >
      <Quote size={32} style={{ color: 'var(--accent)', opacity: 0.25, marginBottom: 10 }} />

      <div style={{ minHeight: 160, position: 'relative' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <p style={{
              fontSize: 18, lineHeight: 1.6,
              color: 'var(--text-primary)',
              fontWeight: 500,
              marginBottom: 24,
            }}>
              "{t.quote}"
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{
                width: 44, height: 44, borderRadius: '50%',
                background: t.avatarBg || 'var(--accent-light)',
                color: t.avatarText || 'var(--accent-text)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 16, fontWeight: 700,
              }}>
                {t.initials}
              </div>
              <div>
                <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>
                  {t.name}
                </p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                  {t.role} · {t.tag}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Nav */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        marginTop: 24, paddingTop: 16, borderTop: '1px solid var(--border-light)',
      }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Show testimonial ${i + 1}`}
              style={{
                width: i === index ? 24 : 8,
                height: 8, borderRadius: 4,
                border: 'none',
                background: i === index ? 'var(--carousel-dot-active)' : 'var(--carousel-dot)',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
              }}
            />
          ))}
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button onClick={() => setIndex((index - 1 + items.length) % items.length)} aria-label="Previous" style={navBtn}>
            <ChevronLeft size={16} />
          </button>
          <button onClick={() => setIndex((index + 1) % items.length)} aria-label="Next" style={navBtn}>
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

const navBtn = {
  width: 32, height: 32, borderRadius: 8,
  border: '1px solid var(--border)', background: 'transparent',
  color: 'var(--text-secondary)', cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
};
