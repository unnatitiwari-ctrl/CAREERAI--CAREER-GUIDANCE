import { useState, useMemo } from 'react';
import { adminAPI, authAPI } from '../services/api';
import {
  Eye, LogOut, Users, Map, FileText, TrendingUp,
  X, Search, ChevronUp, ChevronDown, Brain, Star,
  Briefcase, Zap, CheckCircle2, AlertTriangle,
} from 'lucide-react';

/* ── helpers ── */
const scoreColor = (s) =>
  s > 75 ? 'var(--green)' : s > 50 ? 'var(--score-ok)' : 'var(--score-bad)';

function MiniBar({ value = 0 }) {
  const color = value >= 80 ? 'var(--green)' : value >= 40 ? 'var(--accent)' : 'var(--score-bad)';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ flex: 1, height: 5, borderRadius: 99, background: 'var(--border-light)', minWidth: 60 }}>
        <div style={{ height: '100%', borderRadius: 99, background: color, width: `${value}%`, transition: 'width 0.4s' }} />
      </div>
      <span style={{ fontSize: 11, fontWeight: 600, color, minWidth: 28 }}>{value}%</span>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color = 'var(--accent)', sub }) {
  return (
    <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '18px 20px' }}>
      <div style={{
        width: 44, height: 44, borderRadius: 12,
        background: 'var(--accent-light)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>
        <Icon size={20} color={color} />
      </div>
      <div>
        <p style={{ fontSize: 26, fontWeight: 800, color, lineHeight: 1 }}>{value}</p>
        <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 3 }}>{label}</p>
        {sub && <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>{sub}</p>}
      </div>
    </div>
  );
}

/* ── Section header used inside detail panel ── */
function DetailSection({ icon: Icon, title, children }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
        <div style={{
          width: 26, height: 26, borderRadius: 6,
          background: 'var(--accent-light)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={13} color="var(--accent)" />
        </div>
        <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: 0.5 }}>
          {title}
        </span>
      </div>
      <div style={{ paddingLeft: 2 }}>{children}</div>
    </div>
  );
}

function Field({ label, value }) {
  if (!value || (Array.isArray(value) && value.length === 0)) return null;
  return (
    <div style={{ marginBottom: 8 }}>
      <span style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.4 }}>{label}: </span>
      {Array.isArray(value)
        ? <span style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 500 }}>{value.join(', ')}</span>
        : <span style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 500 }}>{value}</span>}
    </div>
  );
}

/* ── User detail side panel ── */
function UserDetail({ sel, onClose }) {
  const { user, profile, roadmap, latest_resume, activity } = sel;

  return (
    <div className="card animate-fade-in" style={{ display: 'flex', flexDirection: 'column', maxHeight: 'calc(100vh - 220px)', padding: 0, overflow: 'hidden' }}>
      {/* Header — always visible, never scrolls */}
      <div style={{
        flexShrink: 0,
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
        padding: '16px 20px', borderBottom: '1px solid var(--border)',
        background: 'var(--bg-secondary)',
      }}>
        <div>
          <p style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>{user.name || '—'}</p>
          <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>{user.email}</p>
          <div style={{ display: 'flex', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
            <span className={`badge ${user.auth_type === 'google' ? 'badge-primary' : 'badge-warning'}`}>{user.auth_type}</span>
            {activity?.message_count > 0 && (
              <span className="badge" style={{ background: 'var(--border-light)', color: 'var(--text-secondary)' }}>
                {activity.message_count} messages
              </span>
            )}
            {activity?.resume_count > 0 && (
              <span className="badge" style={{ background: 'var(--border-light)', color: 'var(--text-secondary)' }}>
                {activity.resume_count} resume{activity.resume_count > 1 ? 's' : ''}
              </span>
            )}
          </div>
        </div>
        <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 4 }}>
          <X size={16} />
        </button>
      </div>

      {/* Scrollable content */}
      <div style={{ overflowY: 'auto', flex: 1, padding: '16px 20px' }}>

        {/* Profile completeness */}
        {profile && (
          <div style={{ marginBottom: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: 12, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.5 }}>Profile Completeness</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: profile.completeness_score >= 80 ? 'var(--green)' : 'var(--accent)' }}>
                {profile.completeness_score}%
              </span>
            </div>
            <MiniBar value={profile.completeness_score} />
          </div>
        )}

        {/* Career basics */}
        {profile && (
          <DetailSection icon={Briefcase} title="Career Basics">
            <Field label="Target Role" value={profile.target_role} />
            <Field label="Experience" value={profile.experience_level} />
            <Field label="Education" value={profile.education} />
            <Field label="Skills" value={profile.current_skills} />
            <Field label="Learning Style" value={profile.learning_style} />
            <Field label="Timeline" value={profile.timeline_months ? `${profile.timeline_months} months` : null} />
            <Field label="Blockers" value={profile.blockers} />
          </DetailSection>
        )}

        {/* Personality */}
        {profile && (profile.personality_type || profile.work_style || profile.motivation_drivers?.length > 0) && (
          <DetailSection icon={Brain} title="Personality">
            <Field label="Type" value={profile.personality_type} />
            <Field label="Work Style" value={profile.work_style} />
            <Field label="Communication" value={profile.communication_style} />
            <Field label="Motivation" value={profile.motivation_drivers} />
            <Field label="Stress Handling" value={profile.stress_handling} />
          </DetailSection>
        )}

        {/* Problem-solving */}
        {profile && (profile.problem_solving_approach || profile.decision_making_style) && (
          <DetailSection icon={Zap} title="Problem-Solving">
            <Field label="Approach" value={profile.problem_solving_approach} />
            <Field label="Decision Making" value={profile.decision_making_style} />
            <Field label="Adaptability" value={profile.adaptability} />
          </DetailSection>
        )}

        {/* Values & Strengths */}
        {profile && (profile.strengths?.length > 0 || profile.work_values?.length > 0) && (
          <DetailSection icon={Star} title="Values & Strengths">
            <Field label="Work Values" value={profile.work_values} />
            <Field label="Environment" value={profile.preferred_work_environment} />
            <Field label="Strengths" value={profile.strengths} />
            <Field label="Growth Areas" value={profile.areas_to_improve} />
          </DetailSection>
        )}

        {/* ATS / Resume */}
        {latest_resume && (
          <DetailSection icon={FileText} title="Latest Resume">
            <div style={{ display: 'flex', gap: 20, marginBottom: 8 }}>
              {[
                { label: 'Overall', val: latest_resume.overall_score },
                { label: 'Structure', val: latest_resume.structural_score },
                { label: 'Content', val: latest_resume.content_score },
              ].map(({ label, val }) => (
                <div key={label} style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: 20, fontWeight: 800, color: scoreColor(val), lineHeight: 1 }}>{val}</p>
                  <p style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>{label}</p>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{latest_resume.filename} · {new Date(latest_resume.analyzed_at).toLocaleDateString()}</p>
            {latest_resume.strengths?.length > 0 && (
              <div style={{ marginTop: 8 }}>
                {latest_resume.strengths.map((s, i) => (
                  <div key={i} style={{ display: 'flex', gap: 6, alignItems: 'flex-start', marginTop: 4 }}>
                    <CheckCircle2 size={12} color="var(--green)" style={{ marginTop: 2, flexShrink: 0 }} />
                    <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{s}</span>
                  </div>
                ))}
              </div>
            )}
            {latest_resume.improvements?.length > 0 && (
              <div style={{ marginTop: 6 }}>
                {latest_resume.improvements.map((s, i) => (
                  <div key={i} style={{ display: 'flex', gap: 6, alignItems: 'flex-start', marginTop: 4 }}>
                    <AlertTriangle size={12} color="var(--yellow-text)" style={{ marginTop: 2, flexShrink: 0 }} />
                    <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{s}</span>
                  </div>
                ))}
              </div>
            )}
          </DetailSection>
        )}

        {/* Roadmap */}
        {roadmap?.phases?.length > 0 && (
          <DetailSection icon={Map} title="Roadmap">
            <div style={{ marginBottom: 8 }}>
              <MiniBar value={roadmap.overall_progress || 0} />
              <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
                {roadmap.phases.filter(p => p.completed).length}/{roadmap.phases.length} phases complete
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {roadmap.phases.map((phase) => (
                <div key={phase.phase_number} style={{
                  display: 'flex', gap: 8, alignItems: 'center',
                  padding: '7px 10px', borderRadius: 6,
                  background: phase.completed ? 'var(--green-bg)' : 'var(--bg-secondary)',
                }}>
                  <div style={{
                    width: 18, height: 18, borderRadius: '50%', flexShrink: 0,
                    background: phase.completed ? 'var(--green)' : 'var(--border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {phase.completed && <CheckCircle2 size={11} color="white" />}
                  </div>
                  <span style={{ fontSize: 12, color: phase.completed ? 'var(--green-text)' : 'var(--text-primary)', fontWeight: 500 }}>
                    Phase {phase.phase_number}: {phase.title}
                  </span>
                </div>
              ))}
            </div>
          </DetailSection>
        )}

        {/* Joined */}
        <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
          Joined: {user.created_at ? new Date(user.created_at).toLocaleString() : '—'}
        </p>
      </div>
    </div>
  );
}

/* ── Sort indicator ── */
function SortIcon({ field, sort }) {
  if (sort.field !== field) return <span style={{ opacity: 0.25 }}><ChevronUp size={12} /></span>;
  return sort.dir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />;
}

/* ══════════════════════════════════════
   Main Admin page
══════════════════════════════════════ */
export default function Admin() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [pw, setPw] = useState('');
  const [error, setError] = useState('');
  const [data, setData] = useState(null);
  const [sel, setSel] = useState(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState({ field: 'created_at', dir: 'desc' });

  const login = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const r = await authAPI.adminLogin(pw);
      localStorage.setItem('token', r.data.access_token);
      setLoggedIn(true);
      loadUsers();
    } catch (err) {
      console.error('Admin login failed:', err);
      setError('Invalid admin password');
    }
  };

  const loadUsers = async () => {
    setLoading(true);
    try {
      const r = await adminAPI.getUsers();
      setData(r.data);
    } catch (err) {
      console.error('Failed to load admin users:', err);
    }
    finally { setLoading(false); }
  };

  const view = async (id) => {
    try {
      const r = await adminAPI.getUserDetail(id);
      setSel(r.data);
    } catch (err) {
      console.error('Failed to load user detail:', err);
    }
  };

  const toggleSort = (field) => {
    setSort(prev =>
      prev.field === field
        ? { field, dir: prev.dir === 'asc' ? 'desc' : 'asc' }
        : { field, dir: 'desc' }
    );
  };

  const filteredUsers = useMemo(() => {
    if (!data?.users) return [];
    let list = data.users.filter(u =>
      !search ||
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase()) ||
      u.target_role?.toLowerCase().includes(search.toLowerCase())
    );
    list = [...list].sort((a, b) => {
      const av = a[sort.field] ?? '';
      const bv = b[sort.field] ?? '';
      const cmp = typeof av === 'number' ? av - bv : String(av).localeCompare(String(bv));
      return sort.dir === 'asc' ? cmp : -cmp;
    });
    return list;
  }, [data, search, sort]);

  /* ── Login screen ── */
  if (!loggedIn) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-page)' }}>
        <div style={{ width: '100%', maxWidth: 380, padding: 20 }}>
          <div style={{ background: 'var(--bg-white)', border: '1px solid var(--border)', borderRadius: 12, padding: 28 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4, textAlign: 'center', color: 'var(--text-primary)' }}>Admin Dashboard</h2>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 20 }}>Enter admin password to continue</p>
            <form onSubmit={login} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <input
                type="password" value={pw} onChange={(e) => setPw(e.target.value)}
                placeholder="Password" className="input-field" autoFocus
              />
              {error && <p style={{ color: 'var(--red-text)', fontSize: 13, textAlign: 'center' }}>{error}</p>}
              <button type="submit" className="btn-primary" style={{ width: '100%' }}>Continue</button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  const { stats } = data || {};

  /* ── Dashboard ── */
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-page)', padding: 32 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Top bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)' }}>Admin Dashboard</h1>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>Platform overview and user management</p>
          </div>
          <button
            onClick={() => { setLoggedIn(false); setData(null); setSel(null); }}
            className="btn-secondary" style={{ gap: 6, padding: '8px 14px', fontSize: 13 }}
          >
            <LogOut size={14} /> Logout
          </button>
        </div>

        {/* Stat cards */}
        {stats && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, marginBottom: 28 }}>
            <StatCard icon={Users} label="Total Users" value={stats.total_users} />
            <StatCard icon={Map} label="Roadmaps Generated" value={stats.total_roadmaps} color="var(--green-text)" />
            <StatCard icon={FileText} label="Resumes Analyzed" value={stats.total_resumes} color="var(--blue-text)" />
            <StatCard
              icon={TrendingUp} label="Avg Profile Score" value={`${stats.avg_completeness}%`}
              color={stats.avg_completeness >= 60 ? 'var(--green-text)' : 'var(--score-ok)'}
              sub={`${stats.profiles_complete} profiles complete`}
            />
          </div>
        )}

        {/* Main content */}
        <div style={{ display: 'grid', gridTemplateColumns: sel ? '1fr 380px' : '1fr', gap: 20, alignItems: 'start' }}>

          {/* Users table */}
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            {/* Table header */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '14px 18px', borderBottom: '1px solid var(--border)',
              background: 'var(--bg-secondary)',
            }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', flex: 1 }}>
                Users {filteredUsers.length > 0 && <span style={{ fontWeight: 400, color: 'var(--text-muted)', fontSize: 13 }}>({filteredUsers.length})</span>}
              </h3>
              <div style={{ position: 'relative' }}>
                <Search size={14} color="var(--text-muted)" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                <input
                  value={search} onChange={e => setSearch(e.target.value)}
                  placeholder="Search users…"
                  style={{
                    padding: '7px 12px 7px 30px', borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border)', background: 'var(--bg-white)',
                    color: 'var(--text-primary)', fontSize: 13, outline: 'none',
                    fontFamily: "'DM Sans', sans-serif", width: 200,
                  }}
                />
              </div>
            </div>

            {loading ? (
              <div style={{ padding: 32, display: 'flex', justifyContent: 'center' }}>
                <div className="typing-indicator"><span /><span /><span /></div>
              </div>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      {[
                        { label: 'User', field: 'name' },
                        { label: 'Type', field: 'auth_type' },
                        { label: 'Target Role', field: 'target_role' },
                        { label: 'Completeness', field: 'completeness_score' },
                        { label: 'ATS', field: 'latest_ats_score' },
                        { label: 'Messages', field: 'message_count' },
                        { label: '', field: null },
                      ].map(({ label, field }) => (
                        <th
                          key={label}
                          onClick={() => field && toggleSort(field)}
                          style={{
                            padding: '10px 14px', textAlign: 'left',
                            fontSize: 11, color: 'var(--text-muted)',
                            textTransform: 'uppercase', letterSpacing: 0.5,
                            cursor: field ? 'pointer' : 'default',
                            userSelect: 'none', whiteSpace: 'nowrap',
                          }}
                        >
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                            {label}{field && <SortIcon field={field} sort={sort} />}
                          </span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.length === 0 ? (
                      <tr>
                        <td colSpan={7} style={{ padding: 32, textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
                          {search ? 'No users match your search.' : 'No users yet.'}
                        </td>
                      </tr>
                    ) : filteredUsers.map((u) => (
                      <tr
                        key={u.id}
                        style={{
                          borderBottom: '1px solid var(--border-light)',
                          background: sel?.user?.id === u.id ? 'var(--accent-light)' : 'transparent',
                          transition: 'background 0.15s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = sel?.user?.id === u.id ? 'var(--accent-light)' : 'var(--bg-secondary)'}
                        onMouseLeave={e => e.currentTarget.style.background = sel?.user?.id === u.id ? 'var(--accent-light)' : 'transparent'}
                      >
                        {/* User */}
                        <td style={{ padding: '12px 14px' }}>
                          <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.2 }}>{u.name || '—'}</p>
                          <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{u.email}</p>
                        </td>
                        {/* Auth type */}
                        <td style={{ padding: '12px 14px' }}>
                          <span className={`badge ${u.auth_type === 'google' ? 'badge-primary' : 'badge-warning'}`}>
                            {u.auth_type}
                          </span>
                        </td>
                        {/* Target role */}
                        <td style={{ padding: '12px 14px', fontSize: 13, color: 'var(--text-secondary)', maxWidth: 140 }}>
                          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', display: 'block' }}>
                            {u.target_role || <span style={{ color: 'var(--border)' }}>—</span>}
                          </span>
                        </td>
                        {/* Completeness */}
                        <td style={{ padding: '12px 14px', minWidth: 130 }}>
                          <MiniBar value={u.completeness_score} />
                        </td>
                        {/* ATS score */}
                        <td style={{ padding: '12px 14px' }}>
                          {u.latest_ats_score != null
                            ? <span style={{ fontSize: 14, fontWeight: 700, color: scoreColor(u.latest_ats_score) }}>{u.latest_ats_score}</span>
                            : <span style={{ color: 'var(--border)', fontSize: 13 }}>—</span>}
                        </td>
                        {/* Messages */}
                        <td style={{ padding: '12px 14px', fontSize: 13, color: 'var(--text-secondary)' }}>
                          {u.message_count > 0 ? u.message_count : <span style={{ color: 'var(--border)' }}>—</span>}
                        </td>
                        {/* View */}
                        <td style={{ padding: '12px 14px' }}>
                          <button
                            onClick={() => view(u.id)}
                            style={{
                              background: 'none', border: '1px solid var(--border)', borderRadius: 6,
                              color: 'var(--accent-text)', cursor: 'pointer',
                              display: 'flex', alignItems: 'center', gap: 4,
                              fontSize: 12, padding: '5px 10px', fontFamily: "'DM Sans', sans-serif",
                              transition: 'all 0.15s',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.background = 'var(--accent-light)'; e.currentTarget.style.borderColor = 'var(--accent)'; }}
                            onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.borderColor = 'var(--border)'; }}
                          >
                            <Eye size={13} /> View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* User detail panel */}
          {sel && <UserDetail sel={sel} onClose={() => setSel(null)} />}
        </div>
      </div>
    </div>
  );
}
