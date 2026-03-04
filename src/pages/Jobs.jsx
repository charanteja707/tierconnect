import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Jobs.css';

const fallbackJobs = [
  { _id: '1', title: 'Frontend Developer', company: 'TCS', location: 'Hyderabad', salary: '4-6 LPA', skills: ['React', 'CSS', 'JavaScript'], description: 'Build UI components', applyLink: '#' },
  { _id: '2', title: 'Backend Developer', company: 'Infosys', location: 'Bangalore', salary: '5-8 LPA', skills: ['Node.js', 'MongoDB', 'Express'], description: 'Build APIs', applyLink: '#' },
  { _id: '3', title: 'Full Stack Developer', company: 'Wipro', location: 'Chennai', salary: '6-10 LPA', skills: ['React', 'Node.js', 'SQL'], description: 'End to end development', applyLink: '#' },
];

function getInitials(name) {
  return name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'JB';
}

function Jobs() {
  const [jobs, setJobs] = useState(fallbackJobs);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const fetchRealJobs = async (searchQuery) => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://jsearch.p.rapidapi.com/search?query=${encodeURIComponent(searchQuery)}&page=1&num_pages=1`,
        {
          headers: {
            'x-rapidapi-host': 'jsearch.p.rapidapi.com',
            'x-rapidapi-key': process.env.REACT_APP_RAPIDAPI_KEY,
          },
        }
      );
      const data = await response.json();
      if (data.data && data.data.length > 0) {
        const formatted = data.data.map((job, i) => ({
          _id: job.job_id || String(i),
          title: job.job_title,
          company: job.employer_name,
          location: job.job_city || job.job_country || 'India',
          salary: job.job_min_salary
            ? `${job.job_min_salary}-${job.job_max_salary} ${job.job_salary_currency}`
            : 'Competitive',
          skills: job.job_required_skills || ['Communication', 'Problem Solving'],
          description: job.job_description,
          applyLink: job.job_apply_link,
        }));
        setJobs(formatted);
      }
    } catch (err) {
      console.error('API error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchRealJobs('fresher developer india'); }, []);

  const handleSearch = () => {
    if (search.trim()) fetchRealJobs(search);
  };

  const filtered = jobs.filter(job =>
    job.title.toLowerCase().includes(search.toLowerCase()) ||
    job.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="jobs-page">
      {/* Hero Header */}
      <div className="jobs-hero">
        <h1>Find Your <span>Dream Job</span></h1>
        <p>Real opportunities from top companies across India</p>
        <div className="search-row">
          <input
            className="search-bar"
            placeholder="🔍 Try 'React developer Hyderabad'..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button className="search-btn" onClick={handleSearch}>Search</button>
        </div>
      </div>

      {/* Results count */}
      {!loading && (
        <div className="jobs-meta">
          <span className="jobs-count"><strong>{filtered.length}</strong> jobs found</span>
        </div>
      )}

      {/* Loading */}
      {loading && <p className="loading-text">Finding real jobs for you</p>}

      {/* Jobs Grid */}
      <div className="jobs-grid">
        {filtered.map(job => (
          <div
            className="job-card"
            key={job._id}
            onClick={() => navigate('/jobs/' + job._id, { state: { job } })}
          >
            <div className="job-card-header">
              <div className="job-company-logo">{getInitials(job.company)}</div>
              <span className="job-badge">Hiring</span>
            </div>

            <h2>{job.title}</h2>
            <h3>{job.company}</h3>

            <div className="job-meta-row">
              <span className="job-meta-item">📍 {job.location}</span>
              <span className="job-meta-item">💰 {job.salary}</span>
            </div>

            <div className="skills">
              {(job.skills || []).slice(0, 3).map(s => (
                <span key={s} className="skill-tag">{s}</span>
              ))}
            </div>

            <button className="apply-btn" onClick={(e) => e.stopPropagation()}>
              View Details →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Jobs;
