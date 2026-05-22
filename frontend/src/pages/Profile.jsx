import { useEffect } from 'react';
import { useProfile } from '../context/ProfileContext';
import ProgressBar from '../components/ProgressBar';
import { Check, Brain, Briefcase, Star, Zap, Award } from 'lucide-react';

const SECTIONS = [
  {
    title: 'Career Basics',
    icon: Briefcase,
    fields: [
      { key: 'current_skills', label: 'Skills', type: 'list' },
      { key: 'target_role', label: 'Target Role', type: 'text' },
      { key: 'education', label: 'Education', type: 'text' },
      { key: 'experience_level', label: 'Experience Level', type: 'text' },
      { key: 'learning_style', label: 'Learning Style', type: 'text' },
      { key: 'timeline_months', label: 'Timeline', type: 'number', suffix: ' months' },
      { key: 'interests', label: 'Interests', type: 'list' },
      { key: 'blockers', label: 'Blockers', type: 'text' },
    ],
  },
  {
    title: 'Personality',
    icon: Brain,
    fields: [
      { key: 'personality_type', label: 'Personality Type', type: 'badge' },
      { key: 'work_style', label: 'Work Style', type: 'badge' },
      { key: 'communication_style', label: 'Communication Style', type: 'badge' },
      { key: 'motivation_drivers', label: 'Motivation Drivers', type: 'list' },
      { key: 'stress_handling', label: 'How I Handle Pressure', type: 'text' },
    ],
  },
  {
    title: 'Problem-Solving',
    icon: Zap,
    fields: [
      { key: 'problem_solving_approach', label: 'Problem-Solving Approach', type: 'badge' },
      { key: 'decision_making_style', label: 'Decision-Making Style', type: 'badge' },
      { key: 'adaptability', label: 'Adaptability', type: 'badge' },
    ],
  },
  {
    title: 'Values & Strengths',
    icon: Star,
    fields: [
      { key: 'work_values', label: 'Work Values', type: 'list' },
      { key: 'preferred_work_environment', label: 'Preferred Environment', type: 'text' },
      { key: 'strengths', label: 'Strengths', type: 'list' },
      { key: 'areas_to_improve', label: 'Areas to Grow', type: 'list' },
    ],
  },
];

function hasValue(field, val) {
  if (field.type === 'list') return Array.isArray(val) && val.length > 0;
  if (field.type === 'number') return val > 0;
  return !!val;
}

function FieldValue({ field, val }) {
  if (field.type === 'list') {
    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 2 }}>
        {val.map((v, j) => <span key={j} className="badge badge-primary">{v}</span>)}
      </div>
    );
  }
  if (field.type === 'badge') {
    return (
      <span className="badge badge-primary" style={{ fontSize: 13, padding: '4px 12px' }}>
        {val}
      </span>
    );
  }
  return (
    <p style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-primary)', lineHeight: 1.5 }}>
      {val}{field.suffix || ''}
    </p>
  );
}

function ProfileSection({ section, profile, startDelay }) {
  const Icon = section.icon;
  const filled = section.fields.filter(f => hasValue(f, profile[f.key])).length;

  return (
    <div className="card animate-slide-up" style={{ marginBottom: 20, padding: 0, overflow: 'hidden' }}>
      {/* Section header */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '14px 20px',
        borderBottom: '1px solid var(--border)',
        background: 'var(--bg-secondary)',
      }}>
        <div style={{
          width: 30, height: 30, borderRadius: 8,
          background: 'var(--accent-light)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          <Icon size={15} color="var(--accent)" />
        </div>
        <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', flex: 1 }}>
          {section.title}
        </span>
        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
          {filled}/{section.fields.length}
        </span>
      </div>

      {/* Fields */}
      <div style={{ padding: '8px 0' }}>
        {section.fields.map((f, i) => {
          const val = profile[f.key];
          const has = hasValue(f, val);
          return (
            <div
              key={f.key}
              className="animate-slide-up"
              style={{
                animationDelay: `${(startDelay + i) * 0.04}s`,
                padding: '12px 20px',
                borderBottom: i < section.fields.length - 1 ? '1px solid var(--border)' : 'none',
                display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12,
              }}
            >
              <div style={{ flex: 1, minWidth: 0 }}>
                <label style={{
                  fontSize: 11, color: 'var(--text-muted)',
                  textTransform: 'uppercase', letterSpacing: 0.5,
                  marginBottom: 5, display: 'block',
                }}>
                  {f.label}
                </label>
                {!has ? (
                  <p style={{ color: 'var(--border)', fontSize: 13, fontStyle: 'italic' }}>
                    Not yet collected — keep chatting
                  </p>
                ) : (
                  <FieldValue field={f} val={val} />
                )}
              </div>
              {has && (
                <div style={{
                  width: 20, height: 20, borderRadius: '50%',
                  background: 'var(--green-bg)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0, marginTop: 18,
                }}>
                  <Check size={11} color="var(--green-text)" strokeWidth={2.5} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Profile() {
  const { profile, loading, fetchProfile } = useProfile();
  useEffect(() => { fetchProfile(); }, [fetchProfile]);

  if (loading || !profile) {
    return (
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="typing-indicator"><span /><span /><span /></div>
      </div>
    );
  }

  const score = profile.completeness_score || 0;
  const totalFields = SECTIONS.reduce((n, s) => n + s.fields.length, 0);
  const filledFields = SECTIONS.reduce(
    (n, s) => n + s.fields.filter(f => hasValue(f, profile[f.key])).length, 0
  );

  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: 32 }}>
      <div style={{ maxWidth: 660, margin: '0 auto' }}>

        {/* Header */}
        <div className="animate-fade-in" style={{ marginBottom: 20 }}>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>
            Your Profile
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>
            Built automatically through your conversations with the AI mentor.
          </p>
        </div>

        {/* Completeness card */}
        <div className="card animate-slide-up" style={{ marginBottom: 24 }}>
          <ProgressBar value={score} label="Profile Completeness" />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
            <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              {score >= 80
                ? 'Your profile is ready for roadmap generation.'
                : score >= 40
                  ? 'Good progress! The AI will now ask about your personality and problem-solving style.'
                  : 'Keep chatting — the AI will fill this in automatically.'}
            </p>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', flexShrink: 0, marginLeft: 12 }}>
              {filledFields}/{totalFields} fields
            </p>
          </div>
        </div>

        {/* ATS Score card — only shown after at least one resume analysis */}
        {profile.latest_ats_score != null && (
          <div className="card animate-slide-up" style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <div style={{
                width: 30, height: 30, borderRadius: 8,
                background: 'var(--accent-light)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Award size={15} color="var(--accent)" />
              </div>
              <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', flex: 1 }}>
                Latest ATS Score
              </span>
              {profile.resume_analyzed_at && (
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                  {new Date(profile.resume_analyzed_at).toLocaleDateString()}
                </span>
              )}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <span style={{
                fontSize: 42, fontWeight: 800, lineHeight: 1,
                color: profile.latest_ats_score > 75
                  ? 'var(--green)'
                  : profile.latest_ats_score > 50
                    ? 'var(--score-ok)'
                    : 'var(--score-bad)',
              }}>
                {profile.latest_ats_score}
              </span>
              <div>
                <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>
                  {profile.latest_ats_score > 75
                    ? 'ATS-Ready'
                    : profile.latest_ats_score > 50
                      ? 'Needs Work'
                      : 'Needs Improvement'}
                </p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 3 }}>
                  Run the Resume Analyzer to update this score.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Sections */}
        {SECTIONS.map((section, index) => {
          const start = SECTIONS
            .slice(0, index)
            .reduce((count, current) => count + current.fields.length, 0);
          return (
            <ProfileSection
              key={section.title}
              section={section}
              profile={profile}
              startDelay={start}
            />
          );
        })}
      </div>
    </div>
  );
}
