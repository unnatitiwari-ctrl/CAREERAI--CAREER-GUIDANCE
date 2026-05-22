import { useState, useEffect, useCallback } from 'react';
import { jobsAPI } from '../services/api';
import JobCard from '../components/JobCard';
import { Search, Globe } from 'lucide-react';

const COUNTRIES = [
  { code: 'in', name: 'India',          flag: '🇮🇳', currency: 'INR' },
  { code: 'us', name: 'United States',  flag: '🇺🇸', currency: 'USD' },
  { code: 'gb', name: 'United Kingdom', flag: '🇬🇧', currency: 'GBP' },
  { code: 'ca', name: 'Canada',         flag: '🇨🇦', currency: 'CAD' },
  { code: 'au', name: 'Australia',      flag: '🇦🇺', currency: 'AUD' },
  { code: 'de', name: 'Germany',        flag: '🇩🇪', currency: 'EUR' },
  { code: 'fr', name: 'France',         flag: '🇫🇷', currency: 'EUR' },
  { code: 'it', name: 'Italy',          flag: '🇮🇹', currency: 'EUR' },
  { code: 'es', name: 'Spain',          flag: '🇪🇸', currency: 'EUR' },
  { code: 'nl', name: 'Netherlands',    flag: '🇳🇱', currency: 'EUR' },
  { code: 'at', name: 'Austria',        flag: '🇦🇹', currency: 'EUR' },
  { code: 'be', name: 'Belgium',        flag: '🇧🇪', currency: 'EUR' },
  { code: 'ch', name: 'Switzerland',    flag: '🇨🇭', currency: 'CHF' },
  { code: 'sg', name: 'Singapore',      flag: '🇸🇬', currency: 'SGD' },
  { code: 'nz', name: 'New Zealand',    flag: '🇳🇿', currency: 'NZD' },
  { code: 'pl', name: 'Poland',         flag: '🇵🇱', currency: 'PLN' },
  { code: 'br', name: 'Brazil',         flag: '🇧🇷', currency: 'BRL' },
  { code: 'mx', name: 'Mexico',         flag: '🇲🇽', currency: 'MXN' },
  { code: 'za', name: 'South Africa',   flag: '🇿🇦', currency: 'ZAR' },
];

const COUNTRY_STORAGE_KEY = 'careerai_jobs_country';

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [role, setRole] = useState('');
  const [searchRole, setSearchRole] = useState('');
  const [country, setCountry] = useState(() => {
    return localStorage.getItem(COUNTRY_STORAGE_KEY) || 'in';
  });
  const [loading, setLoading] = useState(true);

  const fetch = useCallback(async (r, c) => {
    setLoading(true);
    try {
      const res = await jobsAPI.get(r || undefined, c || country);
      setJobs(res.data.jobs || []);
      setRole(res.data.role || '');
      if (!r) setSearchRole(res.data.role || '');
    } catch (err) {
      console.error('Failed to fetch jobs:', err);
    } finally { setLoading(false); }
  }, [country]);

  useEffect(() => { fetch(); }, [fetch]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchRole.trim()) fetch(searchRole.trim());
  };

  const handleCountryChange = (e) => {
    const c = e.target.value;
    setCountry(c);
    localStorage.setItem(COUNTRY_STORAGE_KEY, c);
    fetch(searchRole.trim() || undefined, c);
  };

  const activeCountry = COUNTRIES.find(co => co.code === country) || COUNTRIES[0];

  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: 32 }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <div className="animate-fade-in" style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>Job Recommendations</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>
            {role
              ? `Showing "${role}" jobs in ${activeCountry.flag} ${activeCountry.name}`
              : 'Real-time job listings matched to your profile'}
          </p>
        </div>

        <form onSubmit={handleSearch} style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 240px', position: 'relative', minWidth: 200 }}>
            <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text" value={searchRole} onChange={(e) => setSearchRole(e.target.value)}
              placeholder="Search for a role..." className="input-field" style={{ paddingLeft: 36 }}
            />
          </div>

          <div style={{ position: 'relative', minWidth: 200 }}>
            <Globe size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }} />
            <select
              value={country}
              onChange={handleCountryChange}
              className="input-field"
              style={{ paddingLeft: 36, paddingRight: 28, cursor: 'pointer', appearance: 'none' }}
              aria-label="Country"
            >
              {COUNTRIES.map(co => (
                <option key={co.code} value={co.code}>
                  {co.flag} {co.name} ({co.currency})
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn-primary" style={{ whiteSpace: 'nowrap' }}>Search</button>
        </form>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}><div className="typing-indicator"><span/><span/><span/></div></div>
        ) : jobs.length === 0 ? (
          <div className="animate-fade-in" style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ width: 56, height: 56, borderRadius: 14, background: 'var(--accent-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
              <Search size={26} color="var(--accent)" strokeWidth={1.8} />
            </div>
            <h3 style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>No jobs found</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
              Try a different role or switch country — current: {activeCountry.flag} {activeCountry.name}.
            </p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: 16 }}>
            {jobs.map((j, i) => <JobCard key={i} job={j} />)}
          </div>
        )}
      </div>
    </div>
  );
}
