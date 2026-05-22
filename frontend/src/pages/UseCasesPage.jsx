import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  GraduationCap, Rocket, RefreshCw, TrendingUp,
  Sparkles, ArrowRight, Target, Compass,
} from 'lucide-react';

import MarketingNav from '../components/landing/MarketingNav';
import MarketingFooter from '../components/landing/MarketingFooter';
import Section from '../components/landing/Section';
import SectionHeader from '../components/landing/SectionHeader';
import GradientBlur from '../components/landing/GradientBlur';

const USE_CASES = [
  {
    icon: GraduationCap,
    color: 'var(--accent)',
    bg: 'var(--accent-light)',
    audience: 'For Students',
    title: "Figure out what to study — without the pressure",
    pain: "You're picking a major or specialization and everyone has an opinion. The pressure to 'choose right' is paralyzing.",
    help: "CareerAI helps you find what genuinely energizes you by exploring the things you already do for fun, the projects you can't stop thinking about, and the patterns in what you avoid.",
    outcomes: [
      "Clarity on majors that match how you actually think",
      "Internship search aligned to your real interests",
      "First steps in skills employers in those fields want",
      "Honest reflection on what your gut already knows",
    ],
  },
  {
    icon: Rocket,
    color: 'var(--green-text)',
    bg: 'var(--green-bg)',
    audience: 'For Recent Graduates',
    title: "Land your first job with direction, not desperation",
    pain: "You've got the degree but the job market wants experience. The applications feel random and the rejections feel personal.",
    help: "CareerAI gets clear on what kind of company and role will actually use what you bring — then helps you target, prep, and apply with confidence.",
    outcomes: [
      "A ranked shortlist of roles you'll thrive in",
      "ATS-optimized resume with measurable bullets",
      "Skill gaps mapped — and a plan to close them",
      "Interview prep tuned to your personality",
    ],
  },
  {
    icon: RefreshCw,
    color: 'var(--accent-text)',
    bg: 'var(--accent-light)',
    audience: 'For Career Changers',
    title: "Bridge your past experience into a new field",
    pain: "You've built years in one domain and want to switch — but everyone treats you like you're starting from zero. You're not.",
    help: "CareerAI maps your transferable skills, identifies the smallest set of new ones you actually need, and builds a realistic transition roadmap. Including how to talk about your pivot.",
    outcomes: [
      "Transferable-skills audit (you have more than you think)",
      "Minimal-viable skill set for your target field",
      "Narrative coaching — how to position the pivot",
      "Timeline that respects your existing commitments",
    ],
  },
  {
    icon: TrendingUp,
    color: 'var(--blue-text)',
    bg: 'var(--blue-bg)',
    audience: 'For Working Professionals',
    title: "Plan your next move before you need to make it",
    pain: "You're not unhappy, but the next step isn't obvious. Promotion? Pivot? Specialization? Leadership? Hard to evaluate clearly from inside the role.",
    help: "CareerAI is a private thinking partner. It helps you weigh tracks, identify what you're optimizing for, and build a 6–12 month plan that compounds — whether you stay or move.",
    outcomes: [
      "Honest read on what you're actually optimizing for",
      "Comparison of likely next-step paths",
      "Skill investments that pay off in either direction",
      "Quarterly check-ins to adjust as you grow",
    ],
  },
];

export default function UseCasesPage() {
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
            <Compass size={13} /> Use Cases
          </div>
          <h1 style={{
            fontSize: 'clamp(32px, 5vw, 50px)', fontWeight: 800,
            color: 'var(--text-primary)', lineHeight: 1.15,
            letterSpacing: -1, marginBottom: 22,
          }}>
            Built for every stage of{' '}
            <span style={{
              background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>your career</span>
          </h1>
          <p style={{
            fontSize: 18, lineHeight: 1.6, color: 'var(--text-secondary)',
            maxWidth: 620, margin: '0 auto',
          }}>
            From first major to next move — CareerAI meets you where you are, not where templates assume.
          </p>
        </div>
      </section>

      {/* Use cases */}
      <Section padding="40px 32px 60px">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          {USE_CASES.map((uc, i) => (
            <motion.div
              key={uc.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              style={{
                background: 'var(--bg-white)',
                border: '1px solid var(--landing-card-border)',
                borderRadius: 18,
                padding: 'clamp(24px, 4vw, 40px)',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 36,
              }}
            >
              <div>
                <div style={{
                  width: 50, height: 50, borderRadius: 13,
                  background: uc.bg, color: uc.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 18,
                }}>
                  <uc.icon size={22} strokeWidth={2} />
                </div>
                <p style={{
                  fontSize: 12, fontWeight: 700, color: uc.color,
                  textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 8,
                }}>{uc.audience}</p>
                <h2 style={{
                  fontSize: 26, fontWeight: 800, color: 'var(--text-primary)',
                  letterSpacing: -0.4, lineHeight: 1.25, marginBottom: 18,
                }}>{uc.title}</h2>

                <div style={{
                  background: 'var(--red-bg)', color: 'var(--red-text)',
                  borderRadius: 10, padding: '12px 16px', marginBottom: 12,
                }}>
                  <p style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>The pain</p>
                  <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--text-primary)' }}>{uc.pain}</p>
                </div>
                <div style={{
                  background: 'var(--green-bg)', borderRadius: 10,
                  padding: '12px 16px',
                }}>
                  <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--green-text)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>How CareerAI helps</p>
                  <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--text-primary)' }}>{uc.help}</p>
                </div>
              </div>

              <div>
                <p style={{
                  fontSize: 12, fontWeight: 700, color: 'var(--accent-text)',
                  textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 14,
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                }}>
                  <Target size={13} /> What you walk away with
                </p>
                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {uc.outcomes.map(o => (
                    <li key={o} style={{
                      display: 'flex', alignItems: 'flex-start', gap: 12,
                      padding: '14px 16px',
                      background: 'var(--bg-page)', borderRadius: 10,
                      fontSize: 14, color: 'var(--text-primary)', lineHeight: 1.55,
                    }}>
                      <div style={{
                        flexShrink: 0,
                        width: 22, height: 22, borderRadius: 7,
                        background: uc.bg, color: uc.color,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 12, fontWeight: 700,
                      }}>✓</div>
                      {o}
                    </li>
                  ))}
                </ul>
                <button onClick={() => navigate('/login')} style={{
                  marginTop: 20,
                  padding: '11px 20px', borderRadius: 9,
                  border: 'none', background: 'var(--accent)',
                  color: '#FFFFFF', fontSize: 14, fontWeight: 600,
                  cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                }}>
                  Start as a {uc.audience.replace('For ', '').toLowerCase()} <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section padding="60px 32px 100px">
        <SectionHeader
          badge="Get started"
          badgeIcon={Sparkles}
          title="Whichever you are —"
          accent="start free, today"
          subtitle="The AI will figure out which stage you're at. You don't have to pre-label yourself."
        />
        <div style={{ textAlign: 'center', marginTop: 36, display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
          <button onClick={() => navigate('/login')} style={primaryCta}>
            Get Started Free <ArrowRight size={16} />
          </button>
          <Link to="/how-it-works" style={{ ...secondaryCta, textDecoration: 'none' }}>
            How it works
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
