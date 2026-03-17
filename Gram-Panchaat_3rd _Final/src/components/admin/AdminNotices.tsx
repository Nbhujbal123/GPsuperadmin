// @ts-nocheck
import React, { useState, useEffect } from 'react';
import '../../styles/Admin.css';

const AdminNotices = () => {
  const [notices, setNotices] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingNotice, setEditingNotice] = useState(null);
  const [formData, setFormData] = useState({ title: '', description: '', date: '', pdf: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const response = await fetch('http://localhost:54112/api/admin/notices', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await response.json();
      // Ensure data is an array
      const noticesData = Array.isArray(data) ? data : [];
      setNotices(noticesData);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching notices:', error);
      // Set notices to empty array on error to prevent .map() errors
      setNotices([]);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = editingNotice
        ? `http://localhost:54112/api/admin/notices/${editingNotice._id}`
        : 'http://localhost:54112/api/admin/notices';
      const method = editingNotice ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        fetchNotices();
        setShowForm(false);
        setEditingNotice(null);
        setFormData({ title: '', description: '', date: '', pdf: '' });
      } else {
        const errorData = await response.json();
        alert(errorData.message || 'Failed to save notice');
      }
    } catch (error) {
      console.error('Error saving notice:', error);
      alert('Error saving notice. Please try again.');
    }
  };

  const handleEdit = (notice) => {
    setEditingNotice(notice);
    setFormData(notice);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this notice?')) {
      try {
        const response = await fetch(`http://localhost:54112/api/admin/notices/${id}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
          },
        });
        if (response.ok) {
          fetchNotices();
        } else {
          alert('Failed to delete notice');
        }
      } catch (error) {
        console.error('Error deleting notice:', error);
        alert('Error deleting notice. Please try again.');
      }
    }
  };

  // UI STYLING CONSTANTS
  const cardStyles = {
    card: {
      border: 'none',
      borderRadius: '16px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
      backgroundColor: '#fff',
      overflow: 'hidden',
      height: '100%',
      padding: '20px'
    }
  };

  return (
    <div className="container-fluid px-4 py-3">
      {/* Header Section */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold mb-0" style={{ color: '#2c3e50' }}>
          <i className="fas fa-clipboard-list me-2 text-primary"></i>
          Notices Management
        </h3>
        <button
          className="btn admin-btn-primary d-flex align-items-center px-3"
          onClick={() => setShowForm(true)}
        >
          <i className="fas fa-plus me-2"></i>Add Notice
        </button>
      </div>

      {/* Form Section */}
      {showForm && (
        <div className="row mb-4">
          <div className="col-12">
            <div style={cardStyles.card}>
              <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2">
                <h5 className="mb-0 fw-bold" style={{ color: '#2c3e50' }}>
                  <i className={`fas ${editingNotice ? 'fa-edit' : 'fa-plus-circle'} me-2 text-warning`}></i>
                  {editingNotice ? 'Edit Notice' : 'Add New Notice'}
                </h5>
                <button
                  type="button"
                  className="btn btn-light btn-sm border"
                  onClick={() => {
                    setShowForm(false);
                    setEditingNotice(null);
                    setFormData({ title: '', description: '', date: '', pdf: '' });
                  }}
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label small fw-bold">Title</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-bold">Date</label>
                    <input
                      type="date"
                      className="form-control"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label small fw-bold">Description</label>
                    <textarea
                      className="form-control"
                      rows="3"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label small fw-bold">PDF URL (Optional)</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.pdf}
                      onChange={(e) => setFormData({ ...formData, pdf: e.target.value })}
                      placeholder="https://example.com/document.pdf"
                    />
                  </div>
                </div>
                <div className="d-flex gap-2 mt-4">
                  <button type="submit" className="btn admin-btn-primary">
                    <i className="fas fa-save me-2"></i>{editingNotice ? 'Update' : 'Save'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      setShowForm(false);
                      setEditingNotice(null);
                      setFormData({ title: '', description: '', date: '', pdf: '' });
                    }}
                  >
                    <i className="fas fa-times me-2"></i>Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* List Section */}
      <div className="row">
        <div className="col-12">
          <div style={cardStyles.card}>
            <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2">
              <h5 className="mb-0 fw-bold" style={{ color: '#2c3e50' }}>
                <i className="fas fa-list me-2 text-secondary"></i>All Notices
              </h5>
            </div>

            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : notices.length === 0 ? (
              <div className="text-center py-5">
                <i className="fas fa-inbox fa-3x text-muted mb-3 opacity-50"></i>
                <p className="text-muted fw-semibold">No notices found</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th scope="col" style={{ width: '60%' }}>Title & Description</th>
                      <th scope="col">Date</th>
                      <th scope="col" className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {notices.map((notice) => (
                      <tr key={notice._id}>
                        <td>
                          <div className="fw-bold text-dark mb-1">{notice.title}</div>
                          <small className="text-muted d-block text-truncate" style={{ maxWidth: '400px' }}>
                            {notice.description}
                          </small>
                        </td>
                        <td className="text-muted">
                          <i className="far fa-calendar-alt me-2"></i>
                          {new Date(notice.date).toLocaleDateString()}
                        </td>
                        <td className="text-end">
                          <div className="d-flex justify-content-end gap-2">
                            <button
                              className="btn btn-sm btn-outline-primary"
                              onClick={() => handleEdit(notice)}
                              title="Edit"
                            >
                              <i className="fas fa-edit"></i>
                            </button>
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleDelete(notice._id)}
                              title="Delete"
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
    </div>
  );
};

export default AdminNotices;