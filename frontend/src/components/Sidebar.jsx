import { useAuth } from '../context/AuthContext';
import { useProfile } from '../context/ProfileContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import ThemeToggle from './ThemeToggle';
import {
  MessageSquare,
  Map,
  Briefcase,
  User,
  LogOut,
  FileText,
} from 'lucide-react';

const navItems = [
  { path: '/chat', label: 'Chat', icon: MessageSquare },
  { path: '/roadmap', label: 'Roadmap', icon: Map },
  { path: '/jobs', label: 'Jobs', icon: Briefcase },
  { path: '/resume', label: 'Resume Analyzer', icon: FileText },
  { path: '/profile', label: 'Profile', icon: User },
];

export default function Sidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth();
  const { profile, fetchProfile } = useProfile();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => { fetchProfile(); }, [fetchProfile]);

  const handleNav = (path) => { navigate(path); onClose?.(); };
  const completeness = profile?.completeness_score || 0;

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.2)',
            zIndex: 40, display: 'none',
          }}
          className="show-mobile-only"
        />
      )}

      <aside
        className={`${isOpen ? '' : 'hide-mobile'}`}
        style={{
          width: 260,
          height: '100%',
          background: 'var(--bg-white)',
          borderRight: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          flexShrink: 0,
          position: 'relative',
          zIndex: 50,
        }}
      >
        {/* ── Logo ── */}
        <div style={{ padding: '20px 20px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8,
              background: 'var(--accent)', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
              </svg>
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.2 }}>CareerAI</p>
              <p style={{ fontSize: 11, color: 'var(--text-muted)', letterSpacing: 0.2 }}>Career Guidance</p>
            </div>
            <ThemeToggle />
          </div>
        </div>

        {/* ── User ── */}
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            {user?.picture ? (
              <img
                src={user.picture} alt=""
                style={{ width: 34, height: 34, borderRadius: '50%', objectFit: 'cover' }}
              />
            ) : (
              <div style={{
                width: 34, height: 34, borderRadius: '50%',
                background: 'var(--accent-light)', color: 'var(--accent-text)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 14, fontWeight: 600,
              }}>
                {user?.name?.charAt(0)?.toUpperCase() || '?'}
              </div>
            )}
            <div style={{ minWidth: 0 }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {user?.name || 'User'}
              </p>
              <p style={{ fontSize: 11, color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {user?.email}
              </p>
            </div>
          </div>

          {/* Profile completeness */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Profile</span>
              <span style={{ fontSize: 11, fontWeight: 600, color: completeness >= 80 ? 'var(--green-text)' : 'var(--accent-text)' }}>
                {completeness}%
              </span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${completeness}%` }} />
            </div>
          </div>
        </div>

        {/* ── Navigation ── */}
        <nav style={{ flex: 1, padding: '8px 10px', display: 'flex', flexDirection: 'column', gap: 2 }}>
          {navItems.map(({ path, label, icon: Icon }) => {
            const active = location.pathname === path;
            return (
              <button
                key={path}
                onClick={() => handleNav(path)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '9px 12px',
                  borderRadius: 'var(--radius-sm)',
                  border: 'none', cursor: 'pointer', width: '100%', textAlign: 'left',
                  background: active ? 'var(--bg-active)' : 'transparent',
                  color: active ? 'var(--accent-text)' : 'var(--text-secondary)',
                  fontWeight: active ? 600 : 400,
                  fontSize: 13, fontFamily: "'DM Sans', sans-serif",
                  transition: 'var(--transition)',
                  position: 'relative',
                }}
                onMouseEnter={(e) => { if (!active) e.currentTarget.style.background = 'var(--bg-hover)'; }}
                onMouseLeave={(e) => { if (!active) e.currentTarget.style.background = 'transparent'; }}
              >
                {active && (
                  <div style={{
                    position: 'absolute', left: 0, top: 8, bottom: 8,
                    width: 3, borderRadius: 2, background: 'var(--accent)',
                  }} />
                )}
                <Icon size={16} strokeWidth={active ? 2.2 : 1.8} />
                {label}
              </button>
            );
          })}
        </nav>

        {/* ── Logout ── */}
        <div style={{ padding: '12px 10px', borderTop: '1px solid var(--border)' }}>
          <button
            onClick={() => { logout(); navigate('/login'); }}
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '9px 12px', borderRadius: 'var(--radius-sm)',
              border: 'none', cursor: 'pointer', width: '100%',
              background: 'transparent', color: 'var(--red-text)',
              fontWeight: 500, fontSize: 13, fontFamily: "'DM Sans', sans-serif",
              transition: 'var(--transition)',
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--red-hover)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
          >
            <LogOut size={16} strokeWidth={1.8} />
            Log out
          </button>
        </div>
      </aside>
    </>
  );
}
