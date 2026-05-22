import { useState, useEffect, useCallback } from 'react';
import { roadmapAPI } from '../services/api';
import ProgressBar from '../components/ProgressBar';
import RoadmapCard from '../components/RoadmapCard';
import { RefreshCw, Sparkles, Map } from 'lucide-react';

export default function Roadmap() {
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try { const r = await roadmapAPI.get(); setRoadmap(r.data); }
    catch (err) { console.error('Failed to load roadmap:', err); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleGenerate = async () => {
    setGenerating(true); setError('');
    try { const r = await roadmapAPI.generate(); setRoadmap(r.data); }
    catch (e) { setError(e.response?.data?.detail || 'Failed to generate. Chat more to build your profile first.'); }
    finally { setGenerating(false); }
  };

  const handleToggle = async (pn, completed) => {
    try {
      const r = await roadmapAPI.updateProgress({ phase_number: pn, completed });
      setRoadmap((p) => ({ ...p, phases: r.data.phases, overall_progress: r.data.overall_progress }));
    } catch (err) {
      console.error('Failed to update roadmap progress:', err);
    }
  };

  if (loading) return <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div className="typing-indicator"><span/><span/><span/></div></div>;

  const has = roadmap?.phases?.length > 0;

  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: 32 }}>
      <div style={{ maxWidth: 740, margin: '0 auto' }}>
        <div className="animate-fade-in" style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>Your Career Roadmap</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>{has ? 'Follow your personalized path step by step.' : 'Generate your AI-powered career roadmap.'}</p>
        </div>

        {has && (
          <div className="card animate-slide-up" style={{ marginBottom: 24 }}>
            <ProgressBar value={roadmap.overall_progress} label="Overall Progress" />
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8 }}>
              Generated {roadmap.generated_at ? new Date(roadmap.generated_at).toLocaleDateString() : 'recently'}
            </p>
          </div>
        )}

        <div style={{ marginBottom: 24, textAlign: has ? 'right' : 'center' }}>
          <button className="btn-primary" onClick={handleGenerate} disabled={generating}
            style={{ gap: 6, padding: has ? '8px 16px' : '11px 24px', fontSize: has ? 13 : 14 }}>
            {generating ? <><RefreshCw size={14} style={{ animation: 'spin 1s linear infinite' }} /> Generating...</> : has ? <><RefreshCw size={14} /> Regenerate</> : <><Sparkles size={14} /> Generate Roadmap</>}
          </button>
        </div>

        {error && (
          <div style={{ padding: '12px 16px', background: 'var(--red-bg)', border: '1px solid var(--border)', borderRadius: 8, marginBottom: 20 }}>
            <p style={{ color: 'var(--red-text)', fontSize: 13 }}>{error}</p>
          </div>
        )}

        {!has && !generating && (
          <div className="animate-fade-in" style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ width: 56, height: 56, borderRadius: 14, background: 'var(--accent-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
              <Map size={26} color="var(--accent)" strokeWidth={1.8} />
            </div>
            <h3 style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>No roadmap yet</h3>
            <p style={{ color: 'var(--text-muted)', maxWidth: 360, margin: '0 auto', fontSize: 14 }}>Chat with the AI mentor to build your profile, then generate your roadmap.</p>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {roadmap?.phases?.map((p) => <RoadmapCard key={p.phase_number} phase={p} onToggle={handleToggle} />)}
        </div>
      </div>
    </div>
  );
}
