import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Brain, FileSearch, Briefcase, Map, UserCheck,
  Sparkles, ArrowRight, CheckCircle2, Layers,
} from 'lucide-react';

import MarketingNav from '../components/landing/MarketingNav';
import MarketingFooter from '../components/landing/MarketingFooter';
import Section from '../components/landing/Section';
import SectionHeader from '../components/landing/SectionHeader';
import GradientBlur from '../components/landing/GradientBlur';

/* ─── Styles (declared first so FEATURES can reference them) ─── */
const mockCard = {
  width: '100%', maxWidth: 380,
  background: 'var(--bg-white)',
  border: '1px solid var(--landing-card-border)',
  borderRadius: 16, padding: 22,
  boxShadow: 'var(--shadow-lg)',
};

const mockChat = {
  width: '100%', maxWidth: 380,
  background: 'var(--bg-white)',
  border: '1px solid var(--landing-card-border)',
  borderRadius: 16, padding: 18,
  boxShadow: 'var(--shadow-lg)',
  display: 'flex', flexDirection: 'column', gap: 8,
};

const bubbleAI = {
  alignSelf: 'flex-start', maxWidth: '85%',
  padding: '9px 14px', borderRadius: 14,
  background: 'var(--bg-ai-msg)', color: 'var(--text-primary)',
  fontSize: 13, lineHeight: 1.5,
};

const bubbleUser = {
  alignSelf: 'flex-end', maxWidth: '85%',
  padding: '9px 14px', borderRadius: 14,
  background: 'var(--bg-user-msg)', color: '#FFFFFF',
  fontSize: 13, lineHeight: 1.5,
};

const pageWrap = {
  minHeight: '100vh',
  background: 'var(--bg-page)',
  fontFamily: "'DM Sans', system-ui, -apple-system, sans-serif",
  overflowX: 'hidden',
};

const primaryCta = {
  padding: '14px 28px', borderRadius: 10,
  border: 'none', background: 'var(--accent)',
  color: '#FFFFFF', fontSize: 15, fontWeight: 600,
  cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
  display: 'inline-flex', alignItems: 'center', gap: 8,
  boxShadow: '0 4px 14px rgba(79,70,229,0.3)',
};

const secondaryCta = {
  padding: '14px 28px', borderRadius: 10,
  border: '1.5px solid var(--border)', background: 'transparent',
  color: 'var(--text-primary)', fontSize: 15, fontWeight: 600,
  cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
  display: 'inline-flex', alignItems: 'center', gap: 8,
};

const FEATURES = [
  {
    icon: Brain,
    color: 'var(--accent)',
    bg: 'var(--accent-light)',
    title: 'AI Career Mentor',
    tagline: 'A conversation, not a quiz.',
    body: "The mentor adapts to your pace and tone. It asks open-ended questions, follows your lead, and surfaces patterns you may have missed about yourself. No forced multiple-choice. No grading.",
    bullets: [
      'Adapts vocabulary and depth to your style',
      'Remembers prior conversations and follows up',
      'Surfaces strengths and blind spots gently',
      'Always free, no message caps',
    ],
    mock: (
      <div style={mockChat}>
        <div style={bubbleAI}>What kind of work makes you forget to check the time?</div>
        <div style={bubbleUser}>Honestly, debugging weird stuff. I get obsessed.</div>
        <div style={bubbleAI}>That's a strong signal. Curious-problem-solver energy. Let's go deeper…</div>
      </div>
    ),
  },
  {
    icon: UserCheck,
    color: 'var(--green-text)',
    bg: 'var(--green-bg)',
    title: 'Smart Profile Building',
    tagline: 'Your profile builds itself.',
    body: "While you talk, the AI quietly extracts OCEAN traits, skill confidence, motivation type, and learning style. You see your profile grow — and you can correct anything that feels off.",
    bullets: [
      'OCEAN personality model — 5 dimensions',
      'Self-assessed skill confidence levels',
      'Intrinsic vs extrinsic motivation signals',
      'Editable — you stay in control',
    ],
    mock: (
      <div style={mockCard}>
        <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent-text)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>Your Profile · Live</p>
        {[
          { label: 'Openness', val: 86 },
          { label: 'Conscientiousness', val: 72 },
          { label: 'Curiosity-driven', val: 91 },
        ].map(t => (
          <div key={t.label} style={{ marginBottom: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
              <span style={{ color: 'var(--text-secondary)' }}>{t.label}</span>
              <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{t.val}%</span>
            </div>
            <div className="progress-track"><div className="progress-fill" style={{ width: `${t.val}%` }} /></div>
          </div>
        ))}
      </div>
    ),
  },
  {
    icon: Map,
    color: 'var(--accent-text)',
    bg: 'var(--accent-light)',
    title: 'Personalized Roadmap',
    tagline: 'A plan shaped to who you are.',
    body: "A multi-step career plan with skill-gap analysis, curated learning resources, and concrete milestones — generated from your actual profile, not a template. Update it as you grow.",
    bullets: [
      'Skill-gap analysis vs your target role',
      'Curated courses, books, and projects',
      'Weekly milestones you can actually hit',
      'Re-generates as your goals shift',
    ],
    mock: (
      <div style={mockCard}>
        <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent-text)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>Roadmap · Frontend Engineer</p>
        {['Master React hooks (2 wks)', 'Build a portfolio site (3 wks)', 'Contribute to OSS (4 wks)', 'Land 3 interviews (ongoing)'].map((s, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: i < 3 ? '1px solid var(--border-light)' : 'none' }}>
            <CheckCircle2 size={16} color={i === 0 ? 'var(--green)' : 'var(--text-muted)'} />
            <span style={{ fontSize: 13, color: 'var(--text-primary)' }}>{s}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    icon: FileSearch,
    color: 'var(--blue-text)',
    bg: 'var(--blue-bg)',
    title: 'Resume Analyzer',
    tagline: 'See your resume the way ATS bots do.',
    body: "Upload a PDF, DOCX, or TXT. Get an instant ATS-compatibility score, weak-verb detection, missing-metric flags, and a prioritized list of fixes. No guessing what HR systems will do with your file.",
    bullets: [
      'ATS compatibility score (0–100)',
      'Structure, content, and keyword analysis',
      'Actionable, prioritized improvements',
      'Supports PDF, DOCX, TXT',
    ],
    mock: (
      <div style={mockCard}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
          <div style={{
            width: 64, height: 64, borderRadius: '50%',
            background: 'conic-gradient(var(--green) 0% 78%, var(--border-light) 78% 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{
              width: 50, height: 50, borderRadius: '50%',
              background: 'var(--bg-white)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 800, color: 'var(--green-text)', fontSize: 16,
            }}>78</div>
          </div>
          <div>
            <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>ATS Score</p>
            <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Good — 3 quick wins available</p>
          </div>
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          ✓ Strong action verbs<br />
          ⚠ Add measurable impact to bullet 4<br />
          ⚠ Missing keyword: "TypeScript"
        </div>
      </div>
    ),
  },
  {
    icon: Briefcase,
    color: 'var(--green-text)',
    bg: 'var(--green-bg)',
    title: 'Smart Job Matching',
    tagline: 'Real listings, ranked by fit.',
    body: "Live jobs from across the market, filtered and ranked by your personality, skill profile, and goals. Not just keyword matching — actual fit signals based on what kind of work you'll thrive in.",
    bullets: [
      'Live listings from Adzuna API',
      'Ranked by personality + skill fit',
      'Filter by location, level, remote',
      'Save jobs to your profile',
    ],
    mock: (
      <div style={mockCard}>
        <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent-text)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>Top matches for you</p>
        {[
          { title: 'Junior Frontend Engineer', company: 'Linear', fit: 94 },
          { title: 'Product Engineer', company: 'Vercel', fit: 89 },
          { title: 'Full-Stack Developer', company: 'Stripe', fit: 82 },
        ].map((j, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: i < 2 ? '1px solid var(--border-light)' : 'none' }}>
            <div>
              <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{j.title}</p>
              <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{j.company}</p>
            </div>
            <span className="badge badge-success">{j.fit}% fit</span>
          </div>
        ))}
      </div>
    ),
  },
];

export default function FeaturesPage() {
  const navigate = useNavigate();

  return (
    <div style={pageWrap}>
      <MarketingNav />

      {/* Hero */}
      <section style={{ position: 'relative', background: 'var(--gradient-hero)', overflow: 'hidden' }}>
        <GradientBlur variant="hero" />
        <div style={{
          maxWidth: 880, margin: '0 auto',
          padding: '80px 32px 60px',
          textAlign: 'center', position: 'relative', zIndex: 1,
        }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '6px 14px', borderRadius: 9999,
            background: 'var(--accent-light)', color: 'var(--accent-text)',
            fontSize: 12, fontWeight: 600, marginBottom: 22,
          }}>
            <Layers size={13} /> Features
          </div>
          <h1 style={{
            fontSize: 'clamp(32px, 5vw, 50px)', fontWeight: 800,
            color: 'var(--text-primary)', lineHeight: 1.15,
            letterSpacing: -1, marginBottom: 22,
          }}>
            Everything you need to{' '}
            <span style={{
              background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>navigate your career</span>
          </h1>
          <p style={{
            fontSize: 18, lineHeight: 1.6, color: 'var(--text-secondary)',
            maxWidth: 620, margin: '0 auto',
          }}>
            Five tools that work together — a mentor that learns you, a profile that builds itself,
            a roadmap shaped to who you are, and live job + resume insight.
          </p>
        </div>
      </section>

      {/* Feature deep-dives */}
      <Section padding="40px 32px 80px">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 80 }}>
          {FEATURES.map((f, i) => {
            const reversed = i % 2 === 1;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.55 }}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                  gap: 48,
                  alignItems: 'center',
                  direction: reversed ? 'rtl' : 'ltr',
                }}
              >
                <div style={{ direction: 'ltr' }}>
                  <div style={{
                    width: 50, height: 50, borderRadius: 13,
                    background: f.bg, color: f.color,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: 18,
                  }}>
                    <f.icon size={22} strokeWidth={2} />
                  </div>
                  <p style={{
                    fontSize: 13, fontWeight: 700, color: f.color,
                    textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8,
                  }}>{f.tagline}</p>
                  <h2 style={{
                    fontSize: 30, fontWeight: 800, color: 'var(--text-primary)',
                    letterSpacing: -0.5, marginBottom: 16,
                  }}>{f.title}</h2>
                  <p style={{
                    fontSize: 16, lineHeight: 1.7, color: 'var(--text-secondary)',
                    marginBottom: 20,
                  }}>{f.body}</p>
                  <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {f.bullets.map(b => (
                      <li key={b} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, color: 'var(--text-primary)' }}>
                        <CheckCircle2 size={16} color="var(--green)" /> {b}
                      </li>
                    ))}
                  </ul>
                </div>
                <div style={{ direction: 'ltr', display: 'flex', justifyContent: 'center' }}>
                  {f.mock}
                </div>
              </motion.div>
            );
          })}
        </div>
      </Section>

      {/* CTA */}
      <Section padding="40px 32px 100px">
        <SectionHeader
          badge="Get started"
          badgeIcon={Sparkles}
          title="Try every feature —"
          accent="free, no forms"
          subtitle="Start with a single conversation. The rest unlocks naturally."
        />
        <div style={{ textAlign: 'center', marginTop: 36, display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
          <button onClick={() => navigate('/login')} style={primaryCta}>
            Get Started Free <ArrowRight size={16} />
          </button>
          <Link to="/how-it-works" style={{ ...secondaryCta, textDecoration: 'none' }}>
            See how it works
          </Link>
        </div>
      </Section>

      <MarketingFooter />
    </div>
  );
}

