import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import Dashboard from './pages/Dashboard';
import Applications from './pages/Applications';
import Auth from './pages/Auth';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [token, setToken] = useState(null);
  const [userEmail, setUserEmail] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedEmail = localStorage.getItem('userEmail');
    if (savedToken) {
      setToken(savedToken);
      setUserEmail(savedEmail);
    }
    setLoading(false);
  }, []);

  const handleLogin = (newToken, email) => {
    setToken(newToken);
    setUserEmail(email);
    localStorage.setItem('token', newToken);
    localStorage.setItem('userEmail', email);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setToken(null);
    setUserEmail(null);
    localStorage.removeItem('token');
    localStorage.removeItem('userEmail');
    setCurrentPage('auth');
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!token) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-container">
          <h1 className="logo">📋 Job Application Tracker</h1>
          <div className="nav-menu">
            <button
              className={`nav-btn ${currentPage === 'dashboard' ? 'active' : ''}`}
              onClick={() => setCurrentPage('dashboard')}
            >
              Dashboard
            </button>
            <button
              className={`nav-btn ${currentPage === 'applications' ? 'active' : ''}`}
              onClick={() => setCurrentPage('applications')}
            >
              Applications
            </button>
            <div className="user-section">
              <span className="user-email">{userEmail}</span>
              <button className="btn-logout" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="main-content">
        {currentPage === 'dashboard' && <Dashboard token={token} />}
        {currentPage === 'applications' && <Applications token={token} />}
      </main>
    </div>
  );
}

export default App;
