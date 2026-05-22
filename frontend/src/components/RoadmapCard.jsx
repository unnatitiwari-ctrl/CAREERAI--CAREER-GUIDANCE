export default function RoadmapCard({ phase, onToggle }) {
  return (
    <div className="card animate-slide-up" style={{ animationDelay: `${phase.phase_number * 0.08}s`, position: 'relative', opacity: phase.completed ? 0.6 : 1 }}>
      {/* Accent top bar */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, borderRadius: '12px 12px 0 0', background: phase.completed ? 'var(--green-text)' : 'var(--accent)' }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <span className={phase.completed ? 'badge badge-success' : 'badge badge-primary'}>Phase {phase.phase_number}</span>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{phase.duration}</span>
          </div>
          <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)' }}>{phase.title}</h3>
        </div>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', fontSize: 12, color: 'var(--text-secondary)', flexShrink: 0 }}>
          <input type="checkbox" checked={phase.completed} onChange={() => onToggle(phase.phase_number, !phase.completed)}
            style={{ width: 16, height: 16, accentColor: 'var(--accent)', cursor: 'pointer' }} />
          {phase.completed ? 'Done' : 'Complete'}
        </label>
      </div>

      <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 14, lineHeight: 1.5 }}>{phase.goal}</p>

      {phase.skills?.length > 0 && (
        <div style={{ marginBottom: 14 }}>
          <p style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 6 }}>Skills</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {phase.skills.map((s, i) => <span key={i} className="badge badge-primary">{s}</span>)}
          </div>
        </div>
      )}

      {phase.resources?.length > 0 && (
        <div>
          <p style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 6 }}>Resources</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {phase.resources.map((r, i) => (
              <a key={i} href={r.url} target="_blank" rel="noopener noreferrer"
                style={{ display: 'block', padding: '6px 10px', background: 'var(--bg-page)', borderRadius: 6, fontSize: 13, color: 'var(--accent-text)', transition: 'all 0.15s ease' }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'var(--accent-light)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'var(--bg-page)'}>
                {r.name} →
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
