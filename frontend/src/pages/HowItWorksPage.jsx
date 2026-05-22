import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MessageSquare, UserCheck, Map, Sparkles,
  ArrowRight, Compass, ShieldCheck, Brain,
} from 'lucide-react';

import MarketingNav from '../components/landing/MarketingNav';
import MarketingFooter from '../components/landing/MarketingFooter';
import Section from '../components/landing/Section';
import SectionHeader from '../components/landing/SectionHeader';
import GradientBlur from '../components/landing/GradientBlur';

const STEPS = [
  {
    icon: MessageSquare,
    title: 'Talk naturally',
    summary: "Start with a single message. No forms, no onboarding wizards. The AI mentor leads with curiosity — and listens far more than it talks.",
    points: [
      'Open-ended questions, not multiple choice',
      'You can ramble, ask follow-ups, or change topics',
      'The AI matches your tone — casual, formal, technical',
    ],
    example: {
      title: 'A real first exchange',
      lines: [
        { role: 'ai', text: "Hey, I'm CareerAI. Before we get into goals, tell me — what's been on your mind about work or career lately?" },
        { role: 'user', text: "Honestly, I feel stuck. I've been in support for 3 years and I don't know if I want to grow here or leave." },
        { role: 'ai', text: "That stuck feeling is data. Tell me: when you imagine 'leaving', what does the alternative look like? Even fuzzy is fine." },
      ],
    },
  },
  {
    icon: UserCheck,
    title: 'Your profile builds itself',
    summary: "While you talk, the AI extracts signals — OCEAN traits, skills, motivation type, and learning style — and quietly assembles your profile. You can see it grow.",
    points: [
      'OCEAN personality model — 5 dimensions',
      'Skill confidence inferred from how you describe work',
      'Motivation type: intrinsic vs. extrinsic patterns',
      'Learning style: visual, hands-on, reading-led',
    ],
    example: {
      title: "What's being tracked",
      lines: null,
      profile: [
        { label: 'Openness', val: 86 },
        { label: 'Conscientiousness', val: 72 },
        { label: 'Extraversion', val: 54 },
        { label: 'Agreeableness', val: 78 },
        { label: 'Neuroticism', val: 38 },
      ],
    },
  },
  {
    icon: Map,
    title: 'Get your plan',
    summary: "Once your profile has enough signal, the AI generates a personalized roadmap — plus job matches and resume insight. Not a template. A plan shaped to who you are.",
    points: [
      'Step-by-step roadmap with weekly milestones',
      'Curated resources tuned to your learning style',
      'Live job listings ranked by personality + skill fit',
      'Resume analysis with ATS scoring',
    ],
    example: {
      title: 'Your roadmap, day one',
      milestones: [
        'Week 1: Audit current skills vs target role',
        'Week 2–3: Build one portfolio project',
        'Week 4: Apply to 5 ranked job matches',
        'Week 5+: Iterate based on interview feedback',
      ],
    },
  },
];

export default function HowItWorksPage() {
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
            <Compass size={13} /> How It Works
          </div>
          <h1 style={{
            fontSize: 'clamp(32px, 5vw, 50px)', fontWeight: 800,
            color: 'var(--text-primary)', lineHeight: 1.15,
            letterSpacing: -1, marginBottom: 22,
          }}>
            From conversation to{' '}
            <span style={{
              background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>career plan</span>, in 3 steps
          </h1>
          <p style={{
            fontSize: 18, lineHeight: 1.6, color: 'var(--text-secondary)',
            maxWidth: 620, margin: '0 auto',
          }}>
            No forms, no friction. Just a guided conversation that turns into a real,
            shaped-to-you plan.
          </p>
        </div>
      </section>

      {/* Vertical timeline of steps */}
      <Section padding="40px 32px 80px">
        <div style={{ position: 'relative', maxWidth: 920, margin: '0 auto' }}>
          {STEPS.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5 }}
              style={{
                display: 'grid',
                gridTemplateColumns: '60px 1fr',
                gap: 28,
                paddingBottom: i < STEPS.length - 1 ? 60 : 0,
                position: 'relative',
              }}
            >
              {/* Timeline rail + node */}
              <div style={{ position: 'relative' }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 12,
                  background: 'var(--accent)', color: '#FFFFFF',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 8px 24px rgba(79,70,229,0.25)',
                  position: 'relative', zIndex: 2,
                }}>
                  <step.icon size={20} />
                </div>
                {i < STEPS.length - 1 && (
                  <div style={{
                    position: 'absolute',
                    top: 56, left: 23, bottom: -60, width: 2,
                    background: 'linear-gradient(to bottom, var(--accent), var(--border))',
                  }} />
                )}
              </div>

              {/* Content */}
              <div style={{ paddingTop: 4 }}>
                <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-text)', textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 6 }}>
                  Step {String(i + 1).padStart(2, '0')}
                </p>
                <h2 style={{
                  fontSize: 28, fontWeight: 800, color: 'var(--text-primary)',
                  letterSpacing: -0.4, marginBottom: 14,
                }}>{step.title}</h2>
                <p style={{
                  fontSize: 16, lineHeight: 1.7, color: 'var(--text-secondary)',
                  marginBottom: 18,
                }}>{step.summary}</p>
                <ul style={{ listStyle: 'none', padding: 0, marginBottom: 22, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {step.points.map(p => (
                    <li key={p} style={{ fontSize: 14, color: 'var(--text-primary)', display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                      <span style={{
                        flexShrink: 0, marginTop: 7,
                        width: 5, height: 5, borderRadius: '50%', background: 'var(--accent)',
                      }} />
                      {p}
                    </li>
                  ))}
                </ul>

                {/* Example block */}
                <div style={{
                  background: 'var(--bg-white)',
                  border: '1px solid var(--landing-card-border)',
                  borderRadius: 14, padding: 22,
                }}>
                  <p style={{
                    fontSize: 11, fontWeight: 700, color: 'var(--accent-text)',
                    textTransform: 'uppercase', letterSpacing: 1, marginBottom: 14,
                  }}>{step.example.title}</p>

                  {step.example.lines && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {step.example.lines.map((m, idx) => (
                        <div key={idx} style={m.role === 'user' ? bubbleUser : bubbleAI}>
                          {m.text}
                        </div>
                      ))}
                    </div>
                  )}

                  {step.example.profile && (
                    <div>
                      {step.example.profile.map(t => (
                        <div key={t.label} style={{ marginBottom: 10 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                            <span style={{ color: 'var(--text-secondary)' }}>{t.label}</span>
                            <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{t.val}%</span>
                          </div>
                          <div className="progress-track"><div className="progress-fill" style={{ width: `${t.val}%` }} /></div>
                        </div>
                      ))}
                    </div>
                  )}

                  {step.example.milestones && (
                    <ol style={{ paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {step.example.milestones.map(m => (
                        <li key={m} style={{ fontSize: 14, color: 'var(--text-primary)' }}>{m}</li>
                      ))}
                    </ol>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Why no forms */}
      <Section bg="var(--marketing-section-tinted)">
        <div style={{
          maxWidth: 760, margin: '0 auto', textAlign: 'center',
        }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '5px 14px', borderRadius: 9999,
            background: 'var(--accent-light)', color: 'var(--accent-text)',
            fontSize: 12, fontWeight: 600, marginBottom: 22,
          }}>
            <Brain size={13} /> Why no forms?
          </div>
          <h2 style={{
            fontSize: 'clamp(26px, 4vw, 34px)', fontWeight: 800,
            color: 'var(--text-primary)',
            letterSpacing: -0.5, lineHeight: 1.25, marginBottom: 20,
          }}>
            Forms reduce you to checkboxes.{' '}
            <span style={{
              background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>Conversation reveals you.</span>
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.75, color: 'var(--text-secondary)', marginBottom: 14 }}>
            When you answer "What are your skills?" with a dropdown, the system learns what
            you can spell. When you tell a story about the last project you finished,
            it learns how you think, what energized you, and what you avoided.
          </p>
          <p style={{ fontSize: 17, lineHeight: 1.75, color: 'var(--text-secondary)' }}>
            That's the difference between a job board and a mentor.
          </p>
        </div>
      </Section>

      {/* Privacy note */}
      <Section>
        <div style={{
          background: 'var(--bg-white)',
          border: '1px solid var(--landing-card-border)',
          borderRadius: 18, padding: 32,
          display: 'flex', alignItems: 'flex-start', gap: 20,
          flexWrap: 'wrap',
        }}>
          <div style={{
            width: 50, height: 50, borderRadius: 13,
            background: 'var(--green-bg)', color: 'var(--green-text)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <ShieldCheck size={22} />
          </div>
          <div style={{ flex: 1, minWidth: 260 }}>
            <h3 style={{ fontSize: 19, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8 }}>
              Your conversations stay yours
            </h3>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--text-secondary)' }}>
              We store your chat history privately to your account so the AI can remember
              context. You can delete everything anytime from your profile. We never sell or
              share individual conversations.
            </p>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section padding="40px 32px 100px">
        <SectionHeader
          badge="Get started"
          badgeIcon={Sparkles}
          title="Ready to start the"
          accent="conversation?"
          subtitle="No forms. No credit card. Just talk."
        />
        <div style={{ textAlign: 'center', marginTop: 36, display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
          <button onClick={() => navigate('/login')} style={primaryCta}>
            Get Started Free <ArrowRight size={16} />
          </button>
          <Link to="/features" style={{ ...secondaryCta, textDecoration: 'none' }}>
            Explore features
          </Link>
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

const bubbleAI = {
  alignSelf: 'flex-start', maxWidth: '90%',
  padding: '10px 14px', borderRadius: 14,
  background: 'var(--bg-ai-msg)', color: 'var(--text-primary)',
  fontSize: 13, lineHeight: 1.55,
};
const bubbleUser = {
  alignSelf: 'flex-end', maxWidth: '90%',
  padding: '10px 14px', borderRadius: 14,
  background: 'var(--bg-user-msg)', color: '#FFFFFF',
  fontSize: 13, lineHeight: 1.55,
  marginLeft: 'auto',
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
