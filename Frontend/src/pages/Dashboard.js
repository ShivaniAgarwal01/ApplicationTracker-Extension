import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import '../styles/Dashboard.css';

function Dashboard({ token }) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const API_URL = 'http://localhost:5000/api';

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/applications/dashboard/stats`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStats(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load statistics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading"><div className="spinner"></div> Loading...</div>;

  if (error) return <div className="error-message">{error}</div>;

  if (!stats) return <div className="error-message">No data available</div>;

  const statusData = [
    { name: 'Applied', value: stats.appliedCount, color: '#0073b1' },
    { name: 'Interviewing', value: stats.interviewingCount, color: '#ffc107' },
    { name: 'Offer', value: stats.offerCount, color: '#28a745' },
    { name: 'Rejected', value: stats.rejectedCount, color: '#dc3545' },
  ];

  const monthlyData = Object.entries(stats.applicationsByMonth || {}).map(([month, count]) => ({
    month,
    applications: count
  }));

  const topCompaniesData = stats.topCompanies || [];

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card total">
          <div className="stat-number">{stats.totalApplications}</div>
          <div className="stat-label">Total Applications</div>
        </div>
        <div className="stat-card applied">
          <div className="stat-number">{stats.appliedCount}</div>
          <div className="stat-label">Applied</div>
        </div>
        <div className="stat-card interviewing">
          <div className="stat-number">{stats.interviewingCount}</div>
          <div className="stat-label">Interviewing</div>
        </div>
        <div className="stat-card offer">
          <div className="stat-number">{stats.offerCount}</div>
          <div className="stat-label">Offers</div>
        </div>
        <div className="stat-card rejected">
          <div className="stat-number">{stats.rejectedCount}</div>
          <div className="stat-label">Rejected</div>
        </div>
        <div className="stat-card accepted">
          <div className="stat-number">{stats.acceptedCount}</div>
          <div className="stat-label">Accepted</div>
        </div>
      </div>

      {/* Charts */}
      <div className="charts-grid">
        {/* Status Breakdown */}
        <div className="chart-container">
          <h3>Application Status</h3>
          {stats.totalApplications > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData.filter(d => d.value > 0)}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${entry.value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="no-data">No applications yet</p>
          )}
        </div>

        {/* Monthly Trend */}
        <div className="chart-container">
          <h3>Applications Over Time</h3>
          {monthlyData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="applications" stroke="#0073b1" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p className="no-data">No data available</p>
          )}
        </div>

        {/* Top Companies */}
        <div className="chart-container">
          <h3>Top Companies</h3>
          {topCompaniesData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topCompaniesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="company" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#0073b1" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="no-data">No data available</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
