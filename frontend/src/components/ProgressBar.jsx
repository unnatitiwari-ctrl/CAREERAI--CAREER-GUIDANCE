export default function ProgressBar({ value, label }) {
  return (
    <div>
      {label && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 500 }}>{label}</span>
          <span style={{ fontSize: 13, fontWeight: 600, color: value >= 80 ? 'var(--green-text)' : 'var(--accent-text)' }}>{value}%</span>
        </div>
      )}
      <div className="progress-track" style={{ height: 6 }}>
        <div className="progress-fill" style={{ width: `${value}%`, background: value >= 80 ? 'var(--green-text)' : 'var(--accent)' }} />
      </div>
    </div>
  );
}
