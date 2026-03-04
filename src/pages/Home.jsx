import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <div className="hero">
        <h1>Jobs Made for <span>Tier 3 Students</span></h1>
        <p>We know your college name doesn't define you. Your skills do.</p>
        <Link to="/jobs" className="hero-btn">Browse Jobs →</Link>
      </div>
      <div className="stats">
        <div className="stat-card">
          <h2>500+</h2>
          <p>Jobs Listed</p>
        </div>
        <div className="stat-card">
          <h2>200+</h2>
          <p>Companies</p>
        </div>
        <div className="stat-card">
          <h2>1000+</h2>
          <p>Students Placed</p>
        </div>
      </div>
    </div>
  );
}

export default Home;