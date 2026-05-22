import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProfileProvider } from './context/ProfileContext';
import { ThemeProvider } from './context/ThemeContext';
import Sidebar from './components/Sidebar';
import ThemeToggle from './components/ThemeToggle';
import Landing from './pages/Landing';
import FeaturesPage from './pages/FeaturesPage';
import HowItWorksPage from './pages/HowItWorksPage';
import UseCasesPage from './pages/UseCasesPage';
import FAQPage from './pages/FAQPage';
import Login from './pages/Login';
import Chat from './pages/Chat';
import Roadmap from './pages/Roadmap';
import Jobs from './pages/Jobs';
import Profile from './pages/Profile';
import Admin from './pages/Admin';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import { useState } from 'react';
import { Menu } from 'lucide-react';

/* Redirect authenticated users away from public-only pages */
function PublicRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) {
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-page)' }}>
        <div className="typing-indicator"><span /><span /><span /></div>
      </div>
    );
  }
  if (isAuthenticated) return <Navigate to="/chat" replace />;
  return children;
}

function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div style={{
        height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'var(--bg-page)',
      }}>
        <div className="typing-indicator"><span /><span /><span /></div>
      </div>
    );
  }

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <AppLayout />;
}

function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <ProfileProvider>
      <div style={{ display: 'flex', height: '100vh', background: 'var(--bg-page)' }}>
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
          {/* Mobile header */}
          <div className="show-mobile-only" style={{
            padding: '10px 16px', borderBottom: '1px solid var(--border)',
            background: 'var(--bg-white)', display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <button
              onClick={() => setSidebarOpen(true)}
              style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', padding: 4, display: 'flex' }}
            >
              <Menu size={20} strokeWidth={1.8} />
            </button>
            <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', flex: 1 }}>CareerAI</p>
            <ThemeToggle />
          </div>

          <Outlet />
        </div>
      </div>
    </ProfileProvider>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/" element={<PublicRoute><Landing /></PublicRoute>} />
            <Route path="/features" element={<PublicRoute><FeaturesPage /></PublicRoute>} />
            <Route path="/how-it-works" element={<PublicRoute><HowItWorksPage /></PublicRoute>} />
            <Route path="/use-cases" element={<PublicRoute><UseCasesPage /></PublicRoute>} />
            <Route path="/faq" element={<PublicRoute><FAQPage /></PublicRoute>} />
            <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
            <Route path="/admin" element={<Admin />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/chat" element={<Chat />} />
              <Route path="/roadmap" element={<Roadmap />} />
              <Route path="/jobs" element={<Jobs />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/resume" element={<ResumeAnalyzer />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}
