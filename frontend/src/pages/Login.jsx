import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google';
import ThemeToggle from '../components/ThemeToggle';

const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

function LoginForm() {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { googleLogin, emailLogin, emailRegister } = useAuth();
  const navigate = useNavigate();

  const handleGoogle = async (cr) => {
    try {
      setLoading(true);
      setError('');
      await googleLogin(cr.credential);
      navigate('/chat');
    } catch (err) {
      const detail = err?.response?.data?.detail;
      if (detail) {
        setError(`Login failed: ${detail}`);
      } else if (err?.response?.status === 500) {
        setError('Server error. Please try again or use email login.');
      } else if (err?.response?.status === 401) {
        setError('Google authentication rejected. Please try again.');
      } else {
        setError('Google login failed. Check console for details.');
        console.error('Google login error:', err);
      }
    } finally {
      setLoading(false);
    }
  };


  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true); setError('');
    try {
      if (mode === 'register') {
        if (!name.trim()) { setError('Name is required'); setLoading(false); return; }
        await emailRegister(name, email, password);
      } else { await emailLogin(email, password); }
      navigate('/chat');
    } catch (err) { setError(err.response?.data?.detail || 'Something went wrong'); }
    finally { setLoading(false); }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'var(--bg-page)', position: 'relative',
    }}>
      {/* Theme toggle in top right */}
      <div style={{ position: 'absolute', top: 20, right: 20 }}>
        <ThemeToggle />
      </div>

      <div className="animate-slide-up" style={{ width: '100%', maxWidth: 400, padding: 20 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            width: 48, height: 48, borderRadius: 12, margin: '0 auto 14px',
            background: 'var(--accent)', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>CareerAI</h1>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>AI-powered career guidance</p>
        </div>

        {/* Card */}
        <div style={{
          background: 'var(--bg-white)', border: '1px solid var(--border)',
          borderRadius: 12, padding: 28,
          boxShadow: 'var(--shadow-sm)',
        }}>
          {/* Google */}
          <div style={{ marginBottom: 20 }}>
            <GoogleLogin
              onSuccess={handleGoogle}
              onError={() => setError('Google login failed')}
              theme="outline" size="large" width="100%"
              text="continue_with" shape="rectangular"
            />
          </div>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
            <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
            <span style={{ fontSize: 12, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.5 }}>or</span>
            <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {mode === 'register' && (
              <input type="text" value={name} onChange={(e) => setName(e.target.value)}
                placeholder="Full name" className="input-field" required />
            )}
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address" className="input-field" required />
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              placeholder="Password" className="input-field" required minLength={6} />

            {error && (
              <p style={{ color: 'var(--red-text)', fontSize: 13, textAlign: 'center', padding: '8px 12px', background: 'var(--red-bg)', borderRadius: 8 }}>
                {error}
              </p>
            )}

            <button type="submit" className="btn-primary" disabled={loading}
              style={{ width: '100%', padding: '11px 0', fontSize: 14 }}>
              {loading ? 'Please wait...' : mode === 'register' ? 'Create account' : 'Sign in'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 18, fontSize: 13, color: 'var(--text-secondary)' }}>
            {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}{' '}
            <button
              onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--accent-text)', fontWeight: 600, fontFamily: "'DM Sans'", fontSize: 13 }}
            >
              {mode === 'login' ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Login() {
  return (
    <GoogleOAuthProvider clientId='383182428054-09si2jsf36dcd8aiqjq67i69ih454nr9.apps.googleusercontent.com'>
      <LoginForm />
    </GoogleOAuthProvider>
  );
}
