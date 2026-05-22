import { Layers } from 'lucide-react';

export default function SectionHeader({ badge, badgeIcon: Icon = Layers, title, subtitle, accent }) {
  return (
    <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto' }}>
      {badge && (
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          padding: '5px 14px', borderRadius: 9999,
          background: 'var(--accent-light)', color: 'var(--accent-text)',
          fontSize: 12, fontWeight: 600, marginBottom: 16,
        }}>
          <Icon size={12} /> {badge}
        </div>
      )}
      <h2 style={{
        fontSize: 'clamp(28px, 4vw, 38px)', fontWeight: 800, color: 'var(--text-primary)',
        lineHeight: 1.2, letterSpacing: -0.5, marginBottom: 14,
      }}>
        {accent ? (
          <>
            {title}{' '}
            <span style={{
              background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>{accent}</span>
          </>
        ) : title}
      </h2>
      {subtitle && (
        <p style={{ fontSize: 16, lineHeight: 1.7, color: 'var(--text-secondary)' }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
