import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import ThemeToggle from '../ThemeToggle';

const NAV_LINKS = [
  { to: '/features', label: 'Features' },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/use-cases', label: 'Use Cases' },
  { to: '/faq', label: 'FAQ' },
];

export default function MarketingNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'var(--landing-navbar-bg)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border)',
      padding: '0 24px',
    }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 64,
      }}>
        <Link to="/" style={{
          display: 'flex', alignItems: 'center', gap: 10,
          textDecoration: 'none',
        }}>
          <div style={{
            width: 34, height: 34, borderRadius: 9,
            background: 'var(--accent)', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white"
              strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <span style={{ fontSize: 17, fontWeight: 700, color: 'var(--text-primary)' }}>CareerAI</span>
        </Link>

        {/* Desktop links */}
        <div className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {NAV_LINKS.map(link => {
            const active = location.pathname === link.to;
            return (
              <Link key={link.to} to={link.to} onClick={() => setMobileOpen(false)} style={{
                padding: '8px 14px', borderRadius: 6,
                color: active ? 'var(--accent-text)' : 'var(--text-secondary)',
                background: active ? 'var(--accent-light)' : 'transparent',
                fontSize: 13, fontWeight: 600,
                textDecoration: 'none',
                transition: 'all 0.15s ease',
              }}>
                {link.label}
              </Link>
            );
          })}
          <div style={{ width: 1, height: 20, background: 'var(--border)', margin: '0 8px' }} />
          <ThemeToggle />
          <button onClick={() => navigate('/login')} style={{
            padding: '8px 18px', borderRadius: 8,
            border: '1px solid var(--border)', background: 'transparent',
            color: 'var(--text-primary)', fontSize: 13, fontWeight: 600,
            cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
            marginLeft: 4,
          }}>Log in</button>
          <button onClick={() => navigate('/login')} style={{
            padding: '8px 18px', borderRadius: 8,
            border: 'none', background: 'var(--accent)',
            color: '#FFFFFF', fontSize: 13, fontWeight: 600,
            cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
            marginLeft: 4,
          }}>Get Started</button>
        </div>

        {/* Mobile toggle */}
        <div className="show-mobile-only" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <ThemeToggle />
          <button onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu" style={{
            background: 'none', border: '1px solid var(--border)',
            borderRadius: 8, padding: 7, cursor: 'pointer',
            color: 'var(--text-primary)', display: 'flex',
          }}>
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="show-mobile-only" style={{
          borderTop: '1px solid var(--border)',
          background: 'var(--bg-white)',
          padding: '12px 16px',
        }}>
          {NAV_LINKS.map(link => {
            const active = location.pathname === link.to;
            return (
              <Link key={link.to} to={link.to} style={{
                display: 'block',
                padding: '12px 14px', borderRadius: 8, marginBottom: 4,
                color: active ? 'var(--accent-text)' : 'var(--text-primary)',
                background: active ? 'var(--accent-light)' : 'transparent',
                fontSize: 14, fontWeight: 600, textDecoration: 'none',
              }}>
                {link.label}
              </Link>
            );
          })}
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <button onClick={() => { setMobileOpen(false); navigate('/login'); }} style={{
              flex: 1, padding: '10px', borderRadius: 8,
              border: '1px solid var(--border)', background: 'transparent',
              color: 'var(--text-primary)', fontSize: 14, fontWeight: 600,
              cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
            }}>Log in</button>
            <button onClick={() => { setMobileOpen(false); navigate('/login'); }} style={{
              flex: 1, padding: '10px', borderRadius: 8,
              border: 'none', background: 'var(--accent)',
              color: '#FFFFFF', fontSize: 14, fontWeight: 600,
              cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
            }}>Get Started</button>
          </div>
        </div>
      )}
    </nav>
  );
}
