// @ts-nocheck
import React, { useState, useEffect } from 'react';
import '../../styles/Admin.css';

const AdminMeetings = () => {
  const [meetings, setMeetings] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingMeeting, setEditingMeeting] = useState(null);
  const [formData, setFormData] = useState({ title: '', description: '', date: '', time: '', location: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMeetings();
  }, []);

  const fetchMeetings = async () => {
    try {
      const response = await fetch('http://localhost:54112/api/meetings', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await response.json();
      setMeetings(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching meetings:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = editingMeeting
        ? `http://localhost:54112/api/meetings/${editingMeeting._id}`
        : 'http://localhost:54112/api/meetings';
      const method = editingMeeting ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        fetchMeetings();
        setShowForm(false);
        setEditingMeeting(null);
        setFormData({ title: '', description: '', date: '', time: '', location: '' });
      } else {
        alert('Failed to save meeting');
      }
    } catch (error) {
      console.error('Error saving meeting:', error);
      alert('Error saving meeting. Please try again.');
    }
  };

  const handleEdit = (meeting) => {
    setEditingMeeting(meeting);
    setFormData(meeting);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this meeting?')) {
      try {
        const response = await fetch(`http://localhost:54112/api/meetings/${id}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
          },
        });
        if (response.ok) {
          fetchMeetings();
        } else {
          alert('Failed to delete meeting');
        }
      } catch (error) {
        console.error('Error deleting meeting:', error);
        alert('Error deleting meeting. Please try again.');
      }
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0 fw-bold" style={{ color: 'var(--admin-primary)' }}>
          <i className="fas fa-calendar-alt me-2"></i>Meetings Management
        </h2>
        <button
          className="btn admin-btn-primary d-flex align-items-center"
          onClick={() => setShowForm(true)}
        >
          <i className="fas fa-plus me-2"></i>Add Meeting
        </button>
      </div>

      {showForm && (
        <div className="admin-card admin-form-card mb-4 p-3">
          <div className="card-header rounded-2 p-2 mb-3">
            <h5 className="">
              <i className="fas fa-edit me-2 "></i>{editingMeeting ? 'Edit Meeting' : 'Add New Meeting'}
            </h5>
          </div>
          <div className="card-body p-3a">
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Title</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Location</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Date</label>
                  <input
                    type="date"
                    className="form-control"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Time</label>
                  <input
                    type="time"
                    className="form-control"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    required
                  />
                </div>
                <div className="col-12">
                  <label className="form-label fw-semibold">Description</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="d-flex gap-2 mt-4">
                <button type="submit" className="btn admin-btn-primary">
                  <i className="fas fa-save me-2"></i>{editingMeeting ? 'Update' : 'Save'}
                </button>
                <button
                  type="button"
                  className="btn admin-btn-secondary"
                  onClick={() => {
                    setShowForm(false);
                    setEditingMeeting(null);
                    setFormData({ title: '', description: '', date: '', time: '', location: '' });
                  }}
                >
                  <i className="fas fa-times me-2"></i>Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="admin-card">
        <div className="admin-card-header">
          <h5>
            <i className="fas fa-list me-2"></i>All Meetings
          </h5>
        </div>
        <div className="card-body">
          {loading ? (
            <div className="text-center py-4">
              <div className="admin-spinner spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : meetings.length === 0 ? (
            <div className="text-center py-4">
              <i className="fas fa-calendar-times fa-3x text-muted mb-3"></i>
              <p className="text-muted">No meetings found</p>
            </div>
          ) : (
            <div className="admin-table table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Location</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {meetings.map((meeting) => (
                    <tr key={meeting._id}>
                      <td>
                        <div className="fw-semibold">{meeting.title}</div>
                        <small className="text-muted">{meeting.description.substring(0, 50)}...</small>
                      </td>
                      <td>{new Date(meeting.date).toLocaleDateString()}</td>
                      <td>{meeting.time}</td>
                      <td>{meeting.location}</td>
                      <td>
                        <div className="d-flex gap-2">
                          <button
                            className="btn admin-btn-primary d-flex align-items-center justify-content-center"
                            onClick={() => handleEdit(meeting)}
                            style={{ width: '32px', height: '32px' }}
                          >
                            <i className="fas fa-edit"></i>
                          </button>
                          <button
                            className="btn admin-btn-danger d-flex align-items-center justify-content-center"
                            onClick={() => handleDelete(meeting._id)}
                            style={{ width: '32px', height: '32px' }}
                          >
                            <i className="fas fa-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminMeetings;