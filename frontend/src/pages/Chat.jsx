import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import ChatWindow from '../components/ChatWindow';
import InputBar from '../components/InputBar';
import { chatAPI } from '../services/api';
import { useProfile } from '../context/ProfileContext';
import { FileText, ArrowRight, X } from 'lucide-react';

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showResumeBanner, setShowResumeBanner] = useState(false);
  const { profile, fetchProfile } = useProfile();
  const navigate = useNavigate();

  const loadHistory = useCallback(async () => {
    try {
      const res = await chatAPI.getHistory();
      setMessages(res.data.messages || []);
    } catch (err) {
      console.error('Failed to load history:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadHistory(); }, [loadHistory]);

  // Show the resume suggestion banner if profile has no skills yet
  useEffect(() => {
    if (!loading && profile) {
      const hasSkills = profile.current_skills && profile.current_skills.length > 0;
      const dismissed = sessionStorage.getItem('resumeBannerDismissed');
      setShowResumeBanner(!hasSkills && !dismissed);
    }
  }, [loading, profile]);

  const dismissBanner = () => {
    setShowResumeBanner(false);
    sessionStorage.setItem('resumeBannerDismissed', 'true');
  };

  const handleSend = async (text) => {
    const userMsg = { role: 'user', content: text, timestamp: new Date().toISOString() };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    try {
      const res = await chatAPI.sendMessage(text);
      const aiMsg = { role: 'assistant', content: res.data.reply, timestamp: new Date().toISOString() };
      setMessages((prev) => [...prev, aiMsg]);
      if (res.data.profile_updated) fetchProfile();
    } catch {
      setMessages((prev) => [...prev, {
        role: 'assistant',
        content: "Something went wrong — please try again in a moment.",
        timestamp: new Date().toISOString(),
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  if (loading) {
    return (
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="typing-indicator"><span /><span /><span /></div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', flex: 1 }}>
      {/* Top bar */}
      <div style={{
        padding: '14px 20px',
        borderBottom: '1px solid var(--border)',
        background: 'var(--bg-white)',
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{
          width: 34, height: 34, borderRadius: '50%',
          background: 'var(--accent)', display: 'flex',
          alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
          </svg>
        </div>
        <div>
          <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.2 }}>
            Career Mentor
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 2 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green)' }} />
            <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>Online · Ready to help</span>
          </div>
        </div>
      </div>

      {/* Resume suggestion banner */}
      {showResumeBanner && (
        <div className="animate-fade-in" style={{
          margin: '12px 20px 0',
          padding: '12px 16px',
          background: 'var(--accent-light)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-sm)',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{
            width: 34, height: 34, borderRadius: 8,
            background: 'var(--accent)', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <FileText size={16} color="#FFFFFF" />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.3 }}>
              Upload your resume for better guidance
            </p>
            <p style={{ fontSize: 12, color: 'var(--accent-text)', marginTop: 2 }}>
              Get an ATS score and let the AI understand your background instantly.
            </p>
          </div>
          <button
            onClick={() => navigate('/resume')}
            style={{
              display: 'flex', alignItems: 'center', gap: 4,
              padding: '6px 14px', borderRadius: 'var(--radius-sm)',
              background: 'var(--accent)', color: '#FFFFFF',
              border: 'none', cursor: 'pointer',
              fontSize: 12, fontWeight: 600,
              fontFamily: "'DM Sans', sans-serif",
              whiteSpace: 'nowrap', flexShrink: 0,
              transition: 'all 0.15s ease',
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--accent-hover)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'var(--accent)'}
          >
            Upload <ArrowRight size={13} />
          </button>
          <button
            onClick={dismissBanner}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              padding: 4, display: 'flex', color: 'var(--accent-text)', flexShrink: 0,
            }}
          >
            <X size={14} />
          </button>
        </div>
      )}

      <ChatWindow messages={messages} isTyping={isTyping} />
      <InputBar onSend={handleSend} disabled={isTyping} />
    </div>
  );
}
