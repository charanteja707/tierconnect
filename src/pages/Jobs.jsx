import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Jobs.css';

const sampleJobs = [
  { _id: '1', title: "Frontend Developer", company: "TCS", location: "Hyderabad", salary: "3-5 LPA", skills: ["React", "CSS"] },
  { _id: '2', title: "Backend Developer", company: "Infosys", location: "Bangalore", salary: "4-6 LPA", skills: ["Node.js", "MongoDB"] },
  { _id: '3', title: "Full Stack Developer", company: "Wipro", location: "Chennai", salary: "5-8 LPA", skills: ["React", "Node.js"] },
  { _id: '4', title: "Java Developer", company: "HCL", location: "Pune", salary: "3-4 LPA", skills: ["Java", "Spring Boot"] },
  { _id: '5', title: "Python Developer", company: "Tech Mahindra", location: "Hyderabad", salary: "3-5 LPA", skills: ["Python", "Django"] },
  { _id: '6', title: "React Developer", company: "Capgemini", location: "Mumbai", salary: "4-7 LPA", skills: ["React", "JavaScript"] },
];

function Jobs() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const filtered = sampleJobs.filter(job =>
    job.title.toLowerCase().includes(search.toLowerCase()) ||
    job.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="jobs-page">
      <h1>Browse Jobs</h1>
      <input
        className="search-bar"
        placeholder="🔍 Search by role or company..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="jobs-grid">
        {filtered.map(job => (
          <div
            className="job-card"
            key={job._id}
            onClick={() => navigate('/jobs/' + job._id, { state: { job } })}
          >
            <h2>{job.title}</h2>
            <h3>{job.company}</h3>
            <p>📍 {job.location}</p>
            <p>💰 {job.salary}</p>
            <div className="skills">
              {job.skills.map(s => <span key={s} className="skill-tag">{s}</span>)}
            </div>
            <button className="apply-btn" onClick={e => e.stopPropagation()}>
              View Details →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Jobs;