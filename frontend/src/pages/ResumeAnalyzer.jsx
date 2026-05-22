import { useState, useRef, useCallback, useEffect } from 'react';
import { resumeAPI } from '../services/api';
import { useProfile } from '../context/ProfileContext';
import {
  Upload,
  FileText,
  CheckCircle2,
  AlertTriangle,
  Tag,
  RefreshCw,
  X,
} from 'lucide-react';

/* ─── Score colour helper ─── */
const scoreColor = (s) =>
  s > 75 ? 'var(--green)' : s > 50 ? 'var(--score-ok)' : 'var(--score-bad)';

const scoreLabel = (s) =>
  s > 75 ? 'Great' : s > 50 ? 'Needs Work' : 'Poor';

/* ─── Circular Score Gauge ─── */
function ScoreRing({ score, size = 160, stroke = 10, label }) {
  const radius = (size - stroke) / 2;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (score / 100) * circ;
  const color = scoreColor(score);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none"
          stroke="var(--border-light)" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none"
          stroke={color} strokeWidth={stroke}
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s cubic-bezier(0.4,0,0.2,1)' }}
        />
        <text x={size / 2} y={size / 2} textAnchor="middle" dominantBaseline="central"
          style={{ transform: 'rotate(90deg)', transformOrigin: 'center', fontSize: size * 0.22, fontWeight: 700, fill: color }}>
          {score}
        </text>
      </svg>
      {label && (
        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>{label}</span>
      )}
    </div>
  );
}

export default function ResumeAnalyzer() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const [history, setHistory] = useState([]);
  const [updatedFields, setUpdatedFields] = useState([]);
  const inputRef = useRef();
  const { fetchProfile } = useProfile();

  // Load resume history on mount
  useEffect(() => {
    resumeAPI.getHistory()
      .then(res => setHistory(res.data.history || []))
      .catch(() => {});
  }, []);

  const handleFile = useCallback((f) => {
    if (!f) return;
    const name = f.name.toLowerCase();
    const validExts = ['.pdf', '.docx', '.doc', '.txt'];
    if (!validExts.some(ext => name.endsWith(ext))) {
      setError('Unsupported file type. Upload a PDF, DOCX, or TXT file.');
      return;
    }
    if (f.size > 5 * 1024 * 1024) {
      setError('File too large (max 5 MB)');
      return;
    }
    setError('');
    setFile(f);
    setResult(null);
    setUpdatedFields([]);
  }, []);

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setError('');
    setUpdatedFields([]);
    try {
      const res = await resumeAPI.score(file);
      setResult(res.data);

      // Refresh profile context so Profile page reflects new extracted data
      await fetchProfile();

      // Show which fields were updated
      if (res.data.updated_profile_fields?.length) {
        setUpdatedFields(res.data.updated_profile_fields);
      }

      // Prepend to local history list without a refetch
      setHistory(prev => [{
        resume_id: res.data.resume_id,
        analyzed_at: res.data.analyzed_at,
        filename: file.name,
        overall_score: res.data.overall_score,
        structural_score: res.data.structural_score,
        content_score: res.data.content_score,
      }, ...prev]);
    } catch (err) {
      setError(err.response?.data?.detail || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setFile(null);
    setResult(null);
    setError('');
    setUpdatedFields([]);
    if (inputRef.current) inputRef.current.value = '';
  };

  /* ─── Drag & Drop handlers ─── */
  const onDragOver = (e) => { e.preventDefault(); setDragOver(true); };
  const onDragLeave = () => setDragOver(false);
  const onDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files?.[0];
    if (f) handleFile(f);
  };

  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: 32 }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>

        {/* Header */}
        <div className="animate-fade-in" style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>
            Resume ATS Analyzer
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>
            Upload your resume to get an instant ATS compatibility score — results are saved and your profile is updated automatically.
          </p>
        </div>

        {/* ─── Upload Box ─── */}
        {!result && (
          <div className="animate-slide-up card" style={{ maxWidth: 560, margin: '0 auto' }}>
            <div
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
              onClick={() => inputRef.current?.click()}
              style={{
                border: `2px dashed ${dragOver ? 'var(--accent)' : 'var(--border)'}`,
                borderRadius: 'var(--radius-md)',
                padding: '48px 24px',
                textAlign: 'center',
                cursor: 'pointer',
                background: dragOver ? 'var(--accent-light)' : 'var(--bg-page)',
                transition: 'var(--transition)',
              }}
            >
              <input ref={inputRef} type="file" accept=".pdf,.docx,.doc,.txt" hidden
                onChange={(e) => handleFile(e.target.files?.[0])} />

              <div style={{
                width: 56, height: 56, borderRadius: 14,
                background: 'var(--accent-light)', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 16px',
              }}>
                <Upload size={26} color="var(--accent)" strokeWidth={1.8} />
              </div>

              {file ? (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 8 }}>
                    <FileText size={16} color="var(--accent)" />
                    <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>
                      {file.name}
                    </span>
                    <button onClick={(e) => { e.stopPropagation(); reset(); }}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2, display: 'flex', color: 'var(--text-muted)' }}>
                      <X size={14} />
                    </button>
                  </div>
                  <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    {(file.size / 1024).toFixed(0)} KB • Click to change
                  </p>
                </>
              ) : (
                <>
                  <p style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 6 }}>
                    Drag & drop your resume here
                  </p>
                  <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                    or click to browse • PDF, DOCX, TXT • max 5 MB
                  </p>
                </>
              )}
            </div>

            {error && (
              <div style={{
                marginTop: 12, padding: '10px 14px', borderRadius: 'var(--radius-sm)',
                background: 'var(--red-bg)', color: 'var(--red-text)', fontSize: 13, fontWeight: 500,
                display: 'flex', alignItems: 'center', gap: 8,
              }}>
                <AlertTriangle size={14} /> {error}
              </div>
            )}

            <button
              className="btn-primary"
              disabled={!file || loading}
              onClick={handleUpload}
              style={{ width: '100%', marginTop: 16, padding: '12px 20px', fontSize: 14 }}
            >
              {loading ? (
                <>
                  <RefreshCw size={14} style={{ animation: 'spin 1s linear infinite' }} />
                  Analyzing…
                </>
              ) : (
                'Analyze Resume'
              )}
            </button>
          </div>
        )}

        {/* ─── Results ─── */}
        {result && (
          <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

            {/* Scores card */}
            <div className="card" style={{ textAlign: 'center', padding: 32 }}>
              <ScoreRing score={result.overall_score} size={160} label="Overall ATS Score" />

              <p style={{
                fontSize: 14, fontWeight: 600, marginTop: 8,
                color: scoreColor(result.overall_score),
              }}>
                {scoreLabel(result.overall_score)}
              </p>

              <div style={{
                display: 'flex', justifyContent: 'center', gap: 40, marginTop: 28,
                flexWrap: 'wrap',
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <ScoreRing score={result.structural_score} size={90} stroke={7} />
                  <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>
                    ATS Structure
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <ScoreRing score={result.content_score} size={90} stroke={7} />
                  <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>
                    Content Quality
                  </span>
                </div>
              </div>
            </div>

            {/* Profile updated banner */}
            {updatedFields.length > 0 && (
              <div style={{
                padding: '12px 16px', borderRadius: 'var(--radius-sm)',
                background: 'var(--green-bg)',
                display: 'flex', alignItems: 'center', gap: 10,
              }}>
                <CheckCircle2 size={16} color="var(--green-text)" style={{ flexShrink: 0 }} />
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--green-text)' }}>
                    Profile updated from your resume
                  </p>
                  <p style={{ fontSize: 12, color: 'var(--green-text)', opacity: 0.85, marginTop: 2 }}>
                    Extracted: {updatedFields.join(', ')}
                  </p>
                </div>
              </div>
            )}

            {/* Three columns */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: 16,
            }}>
              {/* Strengths */}
              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: 8,
                    background: 'var(--green-bg)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                  }}>
                    <CheckCircle2 size={15} color="var(--green)" />
                  </div>
                  <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>
                    Strengths
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {result.strengths?.length ? result.strengths.map((s, i) => (
                    <div key={i} style={{
                      display: 'flex', alignItems: 'flex-start', gap: 8,
                      fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5,
                    }}>
                      <CheckCircle2 size={14} color="var(--green)" style={{ marginTop: 3, flexShrink: 0 }} />
                      {s}
                    </div>
                  )) : (
                    <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>No strengths identified</p>
                  )}
                </div>
              </div>

              {/* Improvements */}
              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: 8,
                    background: 'var(--yellow-bg)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                  }}>
                    <AlertTriangle size={15} color="var(--yellow-text)" />
                  </div>
                  <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>
                    Improvements
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {result.improvements?.length ? result.improvements.map((s, i) => (
                    <div key={i} style={{
                      display: 'flex', alignItems: 'flex-start', gap: 8,
                      fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5,
                    }}>
                      <AlertTriangle size={14} color="var(--yellow-text)" style={{ marginTop: 3, flexShrink: 0 }} />
                      {s}
                    </div>
                  )) : (
                    <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>No improvements needed</p>
                  )}
                </div>
              </div>

              {/* Missing Keywords */}
              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: 8,
                    background: 'var(--blue-bg)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Tag size={15} color="var(--blue-text)" />
                  </div>
                  <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>
                    Missing Keywords
                  </span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {result.missing_keywords?.length ? result.missing_keywords.map((kw, i) => (
                    <span key={i} style={{
                      display: 'inline-flex', alignItems: 'center', gap: 4,
                      padding: '4px 12px', borderRadius: 'var(--radius-full)',
                      background: 'var(--blue-bg)', color: 'var(--blue-text)',
                      fontSize: 12, fontWeight: 500,
                    }}>
                      <Tag size={11} /> {kw}
                    </span>
                  )) : (
                    <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>None identified</p>
                  )}
                </div>
              </div>
            </div>

            {/* Analyze another */}
            <button className="btn-secondary" onClick={reset}
              style={{ alignSelf: 'center', marginTop: 4, gap: 8 }}>
              <RefreshCw size={14} /> Analyze Another Resume
            </button>
          </div>
        )}

        {/* ─── Resume History ─── */}
        {history.length > 0 && (
          <div style={{ marginTop: 40 }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 14 }}>
              Previous Analyses
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {history.map((item) => (
                <div key={item.resume_id} className="card" style={{
                  display: 'flex', alignItems: 'center',
                  justifyContent: 'space-between', padding: '14px 18px', gap: 16,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 8, flexShrink: 0,
                      background: 'var(--accent-light)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <FileText size={16} color="var(--accent)" />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <p style={{
                        fontSize: 13, fontWeight: 600, color: 'var(--text-primary)',
                        overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                      }}>
                        {item.filename}
                      </p>
                      <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
                        {new Date(item.analyzed_at).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: 24, flexShrink: 0 }}>
                    {[
                      { label: 'Overall', val: item.overall_score },
                      { label: 'Structure', val: item.structural_score },
                      { label: 'Content', val: item.content_score },
                    ].map(({ label, val }) => (
                      <div key={label} style={{ textAlign: 'center' }}>
                        <p style={{ fontSize: 18, fontWeight: 700, color: scoreColor(val), lineHeight: 1 }}>
                          {val}
                        </p>
                        <p style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 3 }}>{label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
