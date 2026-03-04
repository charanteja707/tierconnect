import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './Login.css';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async () => {
    if (!name || !email || !password) { setError('Please fill all fields'); return; }
    try {
      await axios.post('http://localhost:5000/api/auth/register', { name, email, password });
      navigate('/login');
    } catch (err) {
      setError('Registration failed. Try again.');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Join TierConnect 🎓</h1>
        <p className="auth-subtitle">Create your free account</p>
        {error && <div className="error-msg">{error}</div>}
        <input className="auth-input" placeholder="Full name" value={name} onChange={e => setName(e.target.value)} />
        <input className="auth-input" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} />
        <input className="auth-input" placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <button className="auth-btn" onClick={handleRegister}>Create Account</button>
        <p className="auth-switch">Already have an account? <Link to="/login">Login here</Link></p>
      </div>
    </div>
  );
}

export default Register;