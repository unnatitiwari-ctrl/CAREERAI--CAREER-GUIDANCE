import { ExternalLink } from 'lucide-react';

export default function JobCard({ job }) {
  // Salary may be the new structured object or a legacy string from the old cache.
  const s = job.salary;
  const isStructured = s && typeof s === 'object';

  const displayText = isStructured ? s.display : s;
  const inrEquivalent = isStructured ? s.inr_equivalent : null;
  const hasValue = isStructured ? s.has_value : !!s && s !== 'Not specified';

  return (
    <a href={job.url} target="_blank" rel="noopener noreferrer"
      className="card animate-fade-in"
      style={{ display: 'flex', flexDirection: 'column', gap: 10, textDecoration: 'none', position: 'relative' }}>

      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'var(--accent)', borderRadius: '12px 12px 0 0' }} />

      <div>
        <h3 style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 2 }}>{job.title}</h3>
        <p style={{ fontSize: 13, color: 'var(--accent-text)', fontWeight: 500 }}>{job.company}</p>
      </div>

      <div style={{ display: 'flex', gap: 12, fontSize: 12, color: 'var(--text-secondary)', alignItems: 'baseline', flexWrap: 'wrap' }}>
        <span>{job.location}</span>
        {hasValue ? (
          <span style={{ display: 'inline-flex', alignItems: 'baseline', gap: 6, flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--green-text)', fontWeight: 600 }}>{displayText}</span>
            {inrEquivalent && (
              <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>
                ≈ {inrEquivalent}
              </span>
            )}
          </span>
        ) : (
          <span style={{ color: 'var(--text-muted)' }}>{displayText || 'Salary not specified'}</span>
        )}
      </div>

      {job.description && (
        <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {job.description}
        </p>
      )}

      <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--accent-text)', fontWeight: 500 }}>
        Apply <ExternalLink size={12} />
      </div>
    </a>
  );
}
