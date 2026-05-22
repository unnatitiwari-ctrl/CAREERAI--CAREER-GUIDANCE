import { Link } from 'react-router-dom';
import { Mail, Github, Heart } from 'lucide-react';

const LINK_COLUMNS = [
  {
    title: 'Product',
    links: [
      { to: '/features', label: 'Features' },
      { to: '/how-it-works', label: 'How It Works' },
      { to: '/use-cases', label: 'Use Cases' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { to: '/faq', label: 'FAQ' },
      { to: '/#philosophy', label: 'Philosophy' },
      { to: '/login', label: 'Get Started' },
    ],
  },
  {
    title: 'Company',
    links: [
      { to: '/#about', label: 'About' },
      { href: 'mailto:hello@careerai.app', label: 'Contact' },
      { to: '/login', label: 'Log in' },
    ],
  },
];

export default function MarketingFooter() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      background: 'var(--bg-white)',
      marginTop: 40,
    }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto',
        padding: '56px 32px 32px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: 40,
      }}>
        <div style={{ minWidth: 240 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <div style={{
              width: 30, height: 30, borderRadius: 8,
              background: 'var(--accent)', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white"
                strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>CareerAI</span>
          </div>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 16, maxWidth: 280 }}>
            An AI mentor that learns who you are through conversation, then maps your path forward.
          </p>
          <div style={{ display: 'flex', gap: 10 }}>
            <a href="mailto:hello@careerai.app" aria-label="Email" style={iconBtn}>
              <Mail size={15} />
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub" style={iconBtn}>
              <Github size={15} />
            </a>
          </div>
        </div>

        {LINK_COLUMNS.map(col => (
          <div key={col.title}>
            <p style={{
              fontSize: 12, fontWeight: 700, color: 'var(--text-primary)',
              textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16,
            }}>{col.title}</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {col.links.map(link => (
                <li key={link.label}>
                  {link.href ? (
                    <a href={link.href} style={footerLinkStyle}>{link.label}</a>
                  ) : (
                    <Link to={link.to} style={footerLinkStyle}>{link.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div style={{
        borderTop: '1px solid var(--border-light)',
        padding: '20px 32px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: 12,
        maxWidth: 1200, margin: '0 auto',
      }}>
        <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
          © 2026 CareerAI. All rights reserved.
        </p>
        <p style={{ fontSize: 12, color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          Built with <Heart size={11} fill="currentColor" style={{ color: 'var(--accent)' }} /> using AI
        </p>
      </div>
    </footer>
  );
}

const footerLinkStyle = {
  fontSize: 13, color: 'var(--text-secondary)', textDecoration: 'none',
  fontWeight: 500, transition: 'color 0.15s ease',
};

const iconBtn = {
  width: 32, height: 32, borderRadius: 8,
  border: '1px solid var(--border)', background: 'transparent',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  color: 'var(--text-secondary)', textDecoration: 'none',
};
