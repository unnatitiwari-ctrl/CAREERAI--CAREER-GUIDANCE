import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MessageSquare, UserCheck, Map, Brain, FileSearch, Briefcase, Compass,
  ArrowRight, ChevronRight, Sparkles, Waves, GraduationCap,
  Rocket, RefreshCw, TrendingUp, Star, Cpu, Database, Globe,
} from 'lucide-react';

import MarketingNav from '../components/landing/MarketingNav';
import MarketingFooter from '../components/landing/MarketingFooter';
import Section from '../components/landing/Section';
import SectionHeader from '../components/landing/SectionHeader';
import AnimatedCounter from '../components/landing/AnimatedCounter';
import FAQAccordion from '../components/landing/FAQAccordion';
import TestimonialCarousel from '../components/landing/TestimonialCarousel';
import ChatPreviewDemo from '../components/landing/ChatPreviewDemo';
import GradientBlur from '../components/landing/GradientBlur';
import FeatureGrid from '../components/landing/FeatureGrid';
import InteractiveDemo from '../components/landing/InteractiveDemo';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg-page)',
      fontFamily: "'DM Sans', system-ui, -apple-system, sans-serif",
      overflowX: 'hidden',
    }}>
      <MarketingNav />

      {/* ═══════ HERO ═══════ */}
      <section style={{
        position: 'relative',
        background: 'var(--gradient-hero)',
        overflow: 'hidden',
      }}>
        <GradientBlur variant="hero" />
        <div style={{
          maxWidth: 1200, margin: '0 auto',
          padding: '90px 32px 80px',
          display: 'flex', alignItems: 'center', gap: 60,
          flexWrap: 'wrap', position: 'relative', zIndex: 1,
        }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ flex: 1, minWidth: 340 }}
          >
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              padding: '6px 14px', borderRadius: 9999,
              background: 'var(--accent-light)', color: 'var(--accent-text)',
              fontSize: 12, fontWeight: 600, marginBottom: 22,
            }}>
              <Sparkles size={13} /> AI-Powered Career Guidance
            </div>

            <h1 style={{
              fontSize: 'clamp(34px, 5.5vw, 52px)',
              fontWeight: 800, color: 'var(--text-primary)',
              lineHeight: 1.1, letterSpacing: -1.2, marginBottom: 22,
            }}>
              Your career path starts with{' '}
              <span style={{
                background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>knowing yourself</span>
            </h1>

            <p style={{
              fontSize: 18, lineHeight: 1.6, color: 'var(--text-secondary)',
              maxWidth: 540, marginBottom: 34,
            }}>
              An AI mentor that understands you through conversation — then builds
              your personal roadmap, finds skill gaps, and matches you with the
              right opportunities.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 22 }}>
              <motion.button
                whileHover={{ y: -2, boxShadow: '0 8px 22px rgba(79,70,229,0.35)' }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/login')}
                style={primaryCta}
              >
                Get Started Free <ArrowRight size={16} />
              </motion.button>
              <Link to="/how-it-works" style={{ ...secondaryCta, textDecoration: 'none' }}>
                See How It Works
              </Link>
            </div>

            <p style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 500 }}>
              Free to use · No forms · Just a conversation
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            style={{ flex: 1, minWidth: 340, display: 'flex', justifyContent: 'center' }}
          >
            <ChatPreviewDemo />
          </motion.div>
        </div>
      </section>

      {/* ═══════ TECH-STACK STRIP ═══════ */}
      <Section bg="var(--bg-white)" padding="36px 32px" animate={false}>
        <div style={{ textAlign: 'center' }}>
          <p style={{
            fontSize: 12, color: 'var(--text-muted)',
            textTransform: 'uppercase', letterSpacing: 1.5, fontWeight: 700,
            marginBottom: 18,
          }}>
            Powered by industry-leading tech
          </p>
          <div style={{
            display: 'flex', justifyContent: 'center', flexWrap: 'wrap',
            gap: 36, color: 'var(--text-secondary)',
          }}>
            {[
              { icon: Cpu, label: 'Google Gemini' },
              { icon: Database, label: 'MongoDB' },
              { icon: Globe, label: 'Adzuna Jobs API' },
              { icon: Brain, label: 'spaCy NLP' },
              { icon: Rocket, label: 'FastAPI' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                fontSize: 14, fontWeight: 600,
              }}>
                <Icon size={18} /> {label}
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ═══════ STATS BAND ═══════ */}
      <Section bg="var(--marketing-section-tinted)" padding="64px 32px">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: 28, textAlign: 'center',
        }}>
          {[
            { value: 12500, suffix: '+', label: 'Conversations started' },
            { value: 5, suffix: ' traits', label: 'OCEAN dimensions tracked' },
            { value: 25000, suffix: '+', label: 'Live job listings' },
            { value: 98, suffix: '%', label: 'Users report new clarity' },
          ].map(stat => (
            <div key={stat.label}>
              <div style={{
                fontSize: 'clamp(32px, 4vw, 42px)', fontWeight: 800,
                color: 'var(--accent-text)', letterSpacing: -1, marginBottom: 6,
              }}>
                <AnimatedCounter to={stat.value} suffix={stat.suffix} />
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 500 }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* ═══════ HOW IT WORKS ═══════ */}
      <Section id="how-it-works">
        <SectionHeader
          badge="How It Works"
          title="Three steps to a"
          accent="personalized plan"
          subtitle="No forms, no friction. Just a natural conversation that leads to a clear path forward."
        />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 22, marginTop: 48,
        }}>
          {[
            { number: '01', icon: MessageSquare, title: 'Have a conversation', body: 'The AI asks questions naturally, learning your background, personality, and goals. No forms — ever. It feels like talking to a mentor who genuinely cares.' },
            { number: '02', icon: UserCheck, title: 'We build your profile', body: 'Skills, personality traits, learning style, motivation — all mapped silently in the background as you talk. Your profile grows smarter with every message.' },
            { number: '03', icon: Map, title: 'Get your roadmap', body: 'A personalized career plan with skill gap analysis, curated resources, and real-time job recommendations — built uniquely for who you are.' },
          ].map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              whileHover={{ y: -4, boxShadow: 'var(--shadow-lg)' }}
              style={stepCardStyle}
            >
              <span style={stepNumberStyle}>{step.number}</span>
              <div style={iconBoxStyle('var(--accent-light)', 'var(--accent)')}>
                <step.icon size={20} strokeWidth={2} />
              </div>
              <h3 style={cardTitle}>{step.title}</h3>
              <p style={cardBody}>{step.body}</p>
            </motion.div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 36 }}>
          <Link to="/how-it-works" style={inlineLink}>
            See the full walkthrough <ChevronRight size={15} />
          </Link>
        </div>
      </Section>

      {/* ═══════ FEATURES ═══════ */}
      <Section id="features" bg="var(--landing-feature-bg)" style={{
        borderTop: '1px solid var(--border-light)',
        borderBottom: '1px solid var(--border-light)',
      }}>
        <SectionHeader
          badge="Features"
          title="Everything you need,"
          accent="nothing you don't"
          subtitle="Powerful tools that work together to accelerate your career — all powered by AI."
        />

        <FeatureGrid
          columns={4}
          items={[
            { icon: Brain, title: 'AI Career Mentor', body: 'Conversational onboarding that feels human. The AI adapts to your style and builds deep understanding through dialogue.', color: 'var(--accent)', bg: 'var(--accent-light)' },
            { icon: FileSearch, title: 'Resume Analyzer', body: 'Upload PDF, DOCX, or TXT. Get an instant ATS score, structural analysis, and improvement tips.', color: 'var(--blue-text)', bg: 'var(--blue-bg)' },
            { icon: Briefcase, title: 'Smart Job Matching', body: 'Live listings matched to your personality, skills, and goals. Powered by real-time market data.', color: 'var(--green-text)', bg: 'var(--green-bg)' },
            { icon: Map, title: 'Career Roadmap', body: 'A personalized plan with skill-gap analysis, curated resources, and weekly checkpoints.', color: 'var(--accent-text)', bg: 'var(--accent-light)' },
          ]}
        />

        <div style={{ textAlign: 'center', marginTop: 36 }}>
          <Link to="/features" style={inlineLink}>
            Explore all features <ChevronRight size={15} />
          </Link>
        </div>
      </Section>

      {/* ═══════ INTERACTIVE DEMO ═══════ */}
      <Section>
        <SectionHeader
          badge="Live demo"
          badgeIcon={Sparkles}
          title="A taste of the"
          accent="real conversation"
          subtitle="Pick a scenario and see how the AI responds — no sign-up required."
        />
        <div style={{ marginTop: 40 }}>
          <InteractiveDemo />
        </div>
      </Section>

      {/* ═══════ USE CASES PREVIEW ═══════ */}
      <Section bg="var(--marketing-section-tinted)">
        <SectionHeader
          badge="Built for everyone"
          badgeIcon={Compass}
          title="Wherever you are in your"
          accent="career journey"
          subtitle="CareerAI adapts to your stage. Pick the one that sounds most like you."
        />
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 18, marginTop: 44,
        }}>
          {[
            { icon: GraduationCap, title: 'Students', body: 'Explore majors, internships, and what your interests actually point to.' },
            { icon: Rocket, title: 'Recent Graduates', body: 'Land that first role with direction, resume polish, and skill targeting.' },
            { icon: RefreshCw, title: 'Career Changers', body: 'Map the bridge from where you are to where you want to be.' },
            { icon: TrendingUp, title: 'Working Pros', body: 'Plan your next step — leadership tracks, deeper skills, or pivots.' },
          ].map((uc, i) => (
            <motion.div
              key={uc.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              whileHover={{ y: -3 }}
            >
              <Link to="/use-cases" style={{
                display: 'block', padding: 22,
                background: 'var(--bg-white)',
                border: '1px solid var(--landing-card-border)',
                borderRadius: 14, textDecoration: 'none',
                transition: 'all 0.2s ease',
              }}>
                <div style={iconBoxStyle('var(--accent-light)', 'var(--accent)')}>
                  <uc.icon size={20} strokeWidth={2} />
                </div>
                <h3 style={{ ...cardTitle, marginTop: 14 }}>{uc.title}</h3>
                <p style={cardBody}>{uc.body}</p>
                <p style={{
                  marginTop: 14, fontSize: 12, fontWeight: 700,
                  color: 'var(--accent-text)',
                  display: 'inline-flex', alignItems: 'center', gap: 4,
                }}>
                  Learn more <ChevronRight size={13} />
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ═══════ PHILOSOPHY ═══════ */}
      <section id="philosophy" style={{
        background: 'var(--landing-philosophy-bg)',
        position: 'relative', overflow: 'hidden',
      }}>
        <GradientBlur variant="philosophy" />
        <div style={{
          maxWidth: 820, margin: '0 auto',
          padding: '100px 32px',
          textAlign: 'center',
          position: 'relative', zIndex: 1,
        }}>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              padding: '5px 14px', borderRadius: 9999,
              background: 'var(--accent-light)', color: 'var(--accent-text)',
              fontSize: 12, fontWeight: 600, marginBottom: 22,
            }}>
              <Waves size={13} /> Our Philosophy
            </div>

            <h2 style={{
              fontSize: 'clamp(28px, 4.5vw, 40px)', fontWeight: 800,
              color: 'var(--text-primary)',
              lineHeight: 1.15, letterSpacing: -0.8, marginBottom: 24,
            }}>
              Deep knowledge.{' '}
              <span style={{
                background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>Calm surface.</span>
            </h2>

            <p style={{
              fontSize: 17, lineHeight: 1.75, color: 'var(--text-secondary)',
              marginBottom: 22,
            }}>
              Think of the ocean. On the surface, it's calm and beautiful — easy to
              navigate. Underneath, there's an entire world of complexity. That's how
              CareerAI works.
            </p>

            <p style={{
              fontSize: 16, lineHeight: 1.75, color: 'var(--text-secondary)',
              marginBottom: 44,
            }}>
              While you simply have a conversation, the AI is tracking OCEAN personality
              traits, skill confidence levels, motivation type, and learning preferences —
              all from your natural dialogue. No assessments. No questionnaires.
              You just talk. We understand.
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: 14,
            }}>
              {[
                { label: 'Personality Traits', sub: 'OCEAN model' },
                { label: 'Skill Confidence', sub: 'Self-assessed depth' },
                { label: 'Motivation Type', sub: 'Intrinsic vs. extrinsic' },
                { label: 'Learning Style', sub: 'Visual, hands-on, reading' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: 0.1 + i * 0.07 }}
                  style={{
                    background: 'var(--bg-white)',
                    border: '1px solid var(--border)',
                    borderRadius: 12, padding: '18px 16px',
                    textAlign: 'center',
                  }}
                >
                  <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--accent-text)', marginBottom: 4 }}>
                    {item.label}
                  </p>
                  <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{item.sub}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════ TESTIMONIALS ═══════ */}
      <Section>
        <SectionHeader
          badge="Beta voices"
          badgeIcon={Star}
          title="What early users are"
          accent="saying"
          subtitle="Real feedback from our first cohort of beta testers."
        />
        <div style={{ marginTop: 44 }}>
          <TestimonialCarousel items={[
            {
              quote: "I went in thinking I'd get a checklist. I came out understanding why I keep avoiding the roles I 'should' want. That reframe was worth a year of career coaching.",
              name: 'Aisha R.', role: 'CS Senior', tag: 'Beta user',
              initials: 'AR', avatarBg: '#EEF2FF', avatarText: '#4F46E5',
            },
            {
              quote: "The resume analyzer caught three weak action verbs and a missing metric I never would have noticed. Got two interviews in the next two weeks.",
              name: 'Marcus T.', role: 'Marketing → Product', tag: 'Beta user',
              initials: 'MT', avatarBg: '#ECFDF5', avatarText: '#059669',
            },
            {
              quote: "It felt like texting a friend who happens to have read every career book. Not a quiz, not a form — just talking. The roadmap surprised me by being right.",
              name: 'Priya S.', role: 'Bootcamp grad', tag: 'Beta user',
              initials: 'PS', avatarBg: '#EFF6FF', avatarText: '#3B82F6',
            },
            {
              quote: "I've used three other 'AI career' tools. This is the only one that actually listens before recommending. Huge difference.",
              name: 'Jordan K.', role: 'Career changer', tag: 'Beta user',
              initials: 'JK', avatarBg: '#FFFBEB', avatarText: '#D97706',
            },
          ]} />
        </div>
      </Section>

      {/* ═══════ FAQ PREVIEW ═══════ */}
      <Section bg="var(--landing-feature-bg)" style={{
        borderTop: '1px solid var(--border-light)',
      }}>
        <SectionHeader
          badge="FAQ"
          title="Answers to the"
          accent="common questions"
          subtitle="Everything you might be wondering before you start."
        />
        <div style={{ maxWidth: 760, margin: '40px auto 0' }}>
          <FAQAccordion items={[
            { q: 'Is it really free?', a: "Yes. CareerAI is free to use — no credit card, no hidden tier behind a paywall. We don't sell your data either; the platform is funded by ongoing research and grants, not your information." },
            { q: 'What happens to my conversation data?', a: "It's stored privately to your account so the AI can remember context across sessions. You can delete it anytime from your profile, and we never share individual conversations with third parties." },
            { q: 'How accurate is the OCEAN personality analysis?', a: "The model is trained on validated psychometric research and operates from your natural language patterns. It's directional rather than diagnostic — useful for steering recommendations, not for replacing a clinical assessment." },
            { q: 'Do I need to upload a resume to use it?', a: "No. Resume upload is optional and only used by the Resume Analyzer feature. The chat mentor and roadmap work entirely from conversation." },
          ]} />
          <div style={{ textAlign: 'center', marginTop: 28 }}>
            <Link to="/faq" style={inlineLink}>
              View all FAQs <ChevronRight size={15} />
            </Link>
          </div>
        </div>
      </Section>

      {/* ═══════ FINAL CTA ═══════ */}
      <Section padding="100px 32px">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            background: 'var(--gradient-cta)',
            borderRadius: 24,
            padding: 'clamp(40px, 6vw, 70px) 32px',
            textAlign: 'center',
            position: 'relative', overflow: 'hidden',
            boxShadow: '0 20px 60px rgba(79,70,229,0.25)',
          }}
        >
          <h2 style={{
            fontSize: 'clamp(28px, 4vw, 38px)', fontWeight: 800,
            color: '#FFFFFF',
            marginBottom: 16, letterSpacing: -0.5,
          }}>
            Ready to discover your path?
          </h2>
          <p style={{
            fontSize: 17, color: 'rgba(255,255,255,0.85)', maxWidth: 540,
            margin: '0 auto 32px', lineHeight: 1.6,
          }}>
            Start a free conversation with your AI career mentor.
            No sign-up forms — just insight.
          </p>
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/login')}
            style={{
              padding: '15px 38px', borderRadius: 12,
              border: 'none', background: '#FFFFFF',
              color: 'var(--accent)', fontSize: 16, fontWeight: 700,
              cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
              display: 'inline-flex', alignItems: 'center', gap: 8,
              boxShadow: '0 6px 20px rgba(0,0,0,0.15)',
            }}
          >
            Get Started Free <ArrowRight size={18} />
          </motion.button>
        </motion.div>
      </Section>

      <MarketingFooter />
    </div>
  );
}

/* ─── Shared inline styles ─── */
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

const stepCardStyle = {
  background: 'var(--bg-white)',
  border: '1px solid var(--landing-card-border)',
  borderRadius: 14, padding: 28,
  position: 'relative', overflow: 'hidden',
};

const stepNumberStyle = {
  position: 'absolute', top: 16, right: 20,
  fontSize: 48, fontWeight: 800,
  color: 'var(--landing-step-number)', lineHeight: 1,
};

const iconBoxStyle = (bg, color) => ({
  width: 44, height: 44, borderRadius: 11,
  background: bg, color,
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  marginBottom: 18,
});

const cardTitle = {
  fontSize: 17, fontWeight: 700, color: 'var(--text-primary)',
  marginBottom: 8,
};

const cardBody = {
  fontSize: 14, lineHeight: 1.65, color: 'var(--text-secondary)',
};

const inlineLink = {
  display: 'inline-flex', alignItems: 'center', gap: 4,
  fontSize: 14, fontWeight: 700,
  color: 'var(--accent-text)', textDecoration: 'none',
};
