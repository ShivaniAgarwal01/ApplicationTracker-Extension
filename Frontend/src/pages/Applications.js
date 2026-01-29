import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/Applications.css';

function Applications({ token }) {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  const API_URL = 'http://localhost:5000/api';

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/applications`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setApplications(response.data);
    } catch (err) {
      setError('Failed to load applications');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (app) => {
    setEditingId(app.id);
    setEditData({
      status: app.status,
      notes: app.notes,
      followUpDate: app.followUpDate ? app.followUpDate.split('T')[0] : ''
    });
  };

  const handleSave = async (id) => {
    try {
      await axios.put(`${API_URL}/applications/${id}`, editData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setEditingId(null);
      fetchApplications();
    } catch (err) {
      setError('Failed to update application');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      try {
        await axios.delete(`${API_URL}/applications/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchApplications();
      } catch (err) {
        setError('Failed to delete application');
      }
    }
  };

  if (loading) return <div className="loading"><div className="spinner"></div> Loading...</div>;

  return (
    <div className="applications">
      <h1>All Applications</h1>

      {error && <div className="error-message">{error}</div>}

      {applications.length === 0 ? (
        <div className="no-applications">
          <p>📝 No applications yet. Install the Chrome extension to start saving jobs!</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="applications-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Position</th>
                <th>Location</th>
                <th>Status</th>
                <th>Applied Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.map(app => (
                <tr key={app.id} className={`status-${app.status.toLowerCase()}`}>
                  <td>
                    <strong>{app.company}</strong>
                    {app.jobUrl && (
                      <a href={app.jobUrl} target="_blank" rel="noopener noreferrer">
                        View Job →
                      </a>
                    )}
                  </td>
                  <td>{app.position}</td>
                  <td>{app.location || '-'}</td>
                  <td>
                    {editingId === app.id ? (
                      <select
                        value={editData.status}
                        onChange={(e) => setEditData({ ...editData, status: e.target.value })}
                        className="status-select"
                      >
                        <option value="Applied">Applied</option>
                        <option value="Interviewing">Interviewing</option>
                        <option value="Rejected">Rejected</option>
                        <option value="Offer">Offer</option>
                        <option value="Accepted">Accepted</option>
                      </select>
                    ) : (
                      <span className={`badge badge-${app.status.toLowerCase()}`}>
                        {app.status}
                      </span>
                    )}
                  </td>
                  <td>{new Date(app.appliedDate).toLocaleDateString()}</td>
                  <td className="actions">
                    {editingId === app.id ? (
                      <>
                        <button
                          className="btn-save"
                          onClick={() => handleSave(app.id)}
                        >
                          Save
                        </button>
                        <button
                          className="btn-cancel"
                          onClick={() => setEditingId(null)}
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="btn-edit"
                          onClick={() => handleEdit(app)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn-delete"
                          onClick={() => handleDelete(app.id)}
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Applications;
