import { useNavigate } from 'react-router-dom';
import { HelpCircle, Mail, ArrowRight, Sparkles } from 'lucide-react';

import MarketingNav from '../components/landing/MarketingNav';
import MarketingFooter from '../components/landing/MarketingFooter';
import Section from '../components/landing/Section';
import FAQAccordion from '../components/landing/FAQAccordion';
import GradientBlur from '../components/landing/GradientBlur';

const CATEGORIES = [
  {
    title: 'General',
    items: [
      { q: 'Is CareerAI really free?', a: "Yes — completely. There's no paid tier, no credit card, and no message cap. The platform is funded by ongoing research and grants. If we ever introduce a paid tier, the current feature set will remain free." },
      { q: 'Who is CareerAI for?', a: "Anyone navigating a career decision — students choosing a major, recent grads applying for first roles, working professionals planning their next step, or people changing fields entirely. The AI adapts to your stage." },
      { q: 'How is this different from a regular chatbot?', a: "Most chatbots respond to your last message. CareerAI builds a long-term model of who you are — your personality, skills, motivations, and learning style — and uses that to give recommendations that compound across sessions." },
      { q: 'Do I need an account?', a: "Yes, but it takes one click. You can sign in with Google or email. The account lets the AI remember your conversations and profile across sessions." },
    ],
  },
  {
    title: 'Privacy & Data',
    items: [
      { q: 'What happens to my conversation data?', a: "It's stored privately, tied to your account. The AI uses it to remember context across sessions. You can delete all of it anytime from your profile, and we never share individual conversations with third parties." },
      { q: 'Do you sell or share my data?', a: "No. We don't sell user data, and we don't share individual profiles or conversations with advertisers or external companies. The platform is research-funded, not ad-funded." },
      { q: 'Can I delete my account and data?', a: "Yes — anytime. From your profile, there's a delete button that wipes your account, conversations, and profile data. Deletion is immediate and complete." },
      { q: 'Where is my data stored?', a: "In an encrypted MongoDB Atlas database. Your conversations are tied to your user ID and not accessible to anyone outside your account, including our team in normal operation." },
      { q: 'Is my resume retained?', a: "When you upload a resume, the text is extracted for analysis and stored on your profile so you can revisit your score. You can delete the resume at any time from your profile." },
    ],
  },
  {
    title: 'AI & Personality',
    items: [
      { q: 'How accurate is the OCEAN personality analysis?', a: "It's directional rather than diagnostic — useful for steering recommendations, not for replacing a clinical assessment. The model uses validated psychometric research and natural-language signals, and it improves with longer conversation." },
      { q: 'Which AI model powers the chat?', a: "Google Gemini, with a custom orchestration layer that handles profile extraction, OCEAN tracking, and roadmap generation. We also use spaCy for NLP-level entity extraction." },
      { q: 'Can the AI be wrong about me?', a: "Yes, especially early on. The profile is editable — if a trait reading feels off, you can correct it and the system will rebalance future recommendations." },
      { q: 'Does the AI remember our last conversation?', a: "Yes. Your chat history and profile persist across sessions, so the mentor can pick up where you left off — including following up on goals you mentioned weeks ago." },
    ],
  },
  {
    title: 'Resume & Jobs',
    items: [
      { q: 'What file types does the Resume Analyzer support?', a: "PDF, DOCX, and plain TXT. The analyzer extracts text from each, then runs ATS-compatibility scoring, content-quality checks, and keyword analysis." },
      { q: 'How accurate is the ATS score?', a: "It mirrors the parsing logic of common Applicant Tracking Systems — structure, formatting, keyword density, action verbs, and measurable impact. It's a strong directional signal, not a guarantee any specific company's ATS will rank you the same way." },
      { q: 'Where do the job listings come from?', a: "Live listings from the Adzuna jobs API, refreshed regularly. The matching layer ranks them by personality fit, skill alignment, and your stated preferences." },
      { q: 'Can I filter jobs by location or remote?', a: "Yes — location, remote/hybrid/on-site, and experience level are all filterable from the Jobs page." },
    ],
  },
  {
    title: 'Account & Support',
    items: [
      { q: 'How do I reset my password?', a: "If you signed up with email, use the 'forgot password' link on the login page. If you signed in with Google, manage your password through your Google account." },
      { q: 'Can I export my data?', a: "Yes — you can request a full export of your profile and conversations from your profile settings, delivered as a JSON file." },
      { q: 'How do I contact support?', a: "Email us at hello@careerai.app — we read every message and aim to respond within two business days." },
      { q: 'Is there a mobile app?', a: "Not yet, but the web app is fully mobile-responsive. A native app is on the roadmap once core features are stable." },
    ],
  },
];

export default function FAQPage() {
  const navigate = useNavigate();

  return (
    <div style={pageWrap}>
      <MarketingNav />

      {/* Hero */}
      <section style={{ position: 'relative', background: 'var(--gradient-hero)', overflow: 'hidden' }}>
        <GradientBlur variant="hero" />
        <div style={{
          maxWidth: 760, margin: '0 auto',
          padding: '80px 32px 50px',
          textAlign: 'center', position: 'relative', zIndex: 1,
        }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '6px 14px', borderRadius: 9999,
            background: 'var(--accent-light)', color: 'var(--accent-text)',
            fontSize: 12, fontWeight: 600, marginBottom: 22,
          }}>
            <HelpCircle size={13} /> FAQ
          </div>
          <h1 style={{
            fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 800,
            color: 'var(--text-primary)', lineHeight: 1.15,
            letterSpacing: -1, marginBottom: 18,
          }}>
            Frequently asked{' '}
            <span style={{
              background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>questions</span>
          </h1>
          <p style={{
            fontSize: 17, lineHeight: 1.6, color: 'var(--text-secondary)',
          }}>
            Everything you might be wondering before you start.
          </p>
        </div>
      </section>

      {/* FAQ categories */}
      <Section padding="40px 32px 80px">
        <div style={{ maxWidth: 820, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 48 }}>
          {CATEGORIES.map(cat => (
            <div key={cat.title}>
              <h2 style={{
                fontSize: 22, fontWeight: 800, color: 'var(--text-primary)',
                marginBottom: 18, letterSpacing: -0.3,
                display: 'inline-flex', alignItems: 'center', gap: 8,
              }}>
                {cat.title}
                <span style={{
                  fontSize: 12, fontWeight: 600,
                  background: 'var(--accent-light)', color: 'var(--accent-text)',
                  padding: '2px 10px', borderRadius: 9999,
                }}>{cat.items.length}</span>
              </h2>
              <FAQAccordion items={cat.items} />
            </div>
          ))}
        </div>
      </Section>

      {/* Still have a question */}
      <Section bg="var(--marketing-section-tinted)" padding="60px 32px">
        <div style={{
          maxWidth: 640, margin: '0 auto',
          textAlign: 'center',
        }}>
          <h2 style={{
            fontSize: 'clamp(24px, 4vw, 30px)', fontWeight: 800,
            color: 'var(--text-primary)', letterSpacing: -0.4,
            marginBottom: 14,
          }}>Still have a question?</h2>
          <p style={{
            fontSize: 16, lineHeight: 1.7, color: 'var(--text-secondary)',
            marginBottom: 24,
          }}>
            We read every message and aim to respond within two business days.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            <a href="mailto:hello@careerai.app" style={{
              padding: '13px 26px', borderRadius: 10,
              border: 'none', background: 'var(--accent)',
              color: '#FFFFFF', fontSize: 14, fontWeight: 600,
              cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
              display: 'inline-flex', alignItems: 'center', gap: 8,
              textDecoration: 'none',
            }}>
              <Mail size={15} /> hello@careerai.app
            </a>
            <button onClick={() => navigate('/login')} style={{
              padding: '13px 26px', borderRadius: 10,
              border: '1.5px solid var(--border)', background: 'transparent',
              color: 'var(--text-primary)', fontSize: 14, fontWeight: 600,
              cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
              display: 'inline-flex', alignItems: 'center', gap: 6,
            }}>
              <Sparkles size={14} /> Ask the AI mentor instead <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </Section>

      <MarketingFooter />
    </div>
  );
}

const pageWrap = {
  minHeight: '100vh',
  background: 'var(--bg-page)',
  fontFamily: "'DM Sans', system-ui, -apple-system, sans-serif",
  overflowX: 'hidden',
};
