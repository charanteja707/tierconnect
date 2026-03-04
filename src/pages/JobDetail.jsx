import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './JobDetail.css';

function JobDetail() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [applied, setApplied] = useState(false);

  const job = state?.job;

  if (!job) {
    return (
      <div className="job-detail-page">
        <button className="back-btn" onClick={() => navigate('/jobs')}>← Back to Jobs</button>
        <div style={{color:'white', textAlign:'center', paddingTop:'100px', fontSize:'20px'}}>
          Job not found. Please go back and click a job card.
        </div>
      </div>
    );
  }

  return (
    <div className="job-detail-page">
      <button className="back-btn" onClick={() => navigate('/jobs')}>← Back to Jobs</button>

      <div className="job-detail-card">
        <div className="job-detail-header">
          <div>
            <h1>{job.title}</h1>
            <h2>{job.company}</h2>
          </div>
          <button
            className={`apply-big-btn ${applied ? 'applied' : ''}`}
            onClick={() => setApplied(true)}
          >
            {applied ? '✅ Applied!' : 'Apply Now'}
          </button>
        </div>

        <div className="job-meta">
          <span>📍 {job.location}</span>
          <span>💰 {job.salary || 'Not disclosed'}</span>
          <span>💼 Full Time</span>
          <span>🎓 Fresher / 0-2 years</span>
        </div>

        <div className="job-skills">
          {job.skills && job.skills.map(s => (
            <span key={s} className="skill-tag">{s}</span>
          ))}
        </div>

        <div className="job-section">
          <h3>📋 Job Description</h3>
          <p>Exciting opportunity for fresh graduates at {job.company}. Join a great team, work on real projects, and grow your career from day one. We welcome applications from all colleges — your skills matter more than your college name.</p>
        </div>

        <div className="job-section">
          <h3>✅ Requirements</h3>
          <ul>
            <li>Basic knowledge of {job.skills && job.skills[0]}</li>
            <li>Good communication skills</li>
            <li>Willingness to learn and grow</li>
            <li>Team player attitude</li>
          </ul>
        </div>

        <div className="job-section">
          <h3>🎓 Why Tier 3 Students Should Apply</h3>
          <p>{job.company} believes in skills over college names. If you have the drive to learn and grow, we want you on our team regardless of which college you attended. Many of our top performers are from tier 3 colleges!</p>
        </div>

        <div className="job-section">
          <h3>🏢 About {job.company}</h3>
          <p>A leading company offering great career opportunities, competitive salary, and a supportive work environment for freshers and experienced professionals alike.</p>
        </div>
      </div>
    </div>
  );
}

export default JobDetail;