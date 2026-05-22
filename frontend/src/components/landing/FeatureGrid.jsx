import { motion } from 'framer-motion';

export default function FeatureGrid({ items, columns = 3 }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: `repeat(auto-fit, minmax(${columns === 4 ? 240 : 280}px, 1fr))`,
      gap: 22,
      marginTop: 48,
    }}>
      {items.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.4, delay: i * 0.06 }}
          whileHover={{ y: -4, boxShadow: 'var(--shadow-lg)' }}
          style={{
            background: 'var(--bg-white)',
            border: '1px solid var(--landing-card-border)',
            borderRadius: 14,
            padding: 26,
            cursor: 'default',
          }}
        >
          <div style={{
            width: 44, height: 44, borderRadius: 11,
            background: item.bg, color: item.color,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            marginBottom: 18,
          }}>
            {item.icon && <item.icon size={20} strokeWidth={2} />}
          </div>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8 }}>
            {item.title}
          </h3>
          <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--text-secondary)' }}>
            {item.body}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
