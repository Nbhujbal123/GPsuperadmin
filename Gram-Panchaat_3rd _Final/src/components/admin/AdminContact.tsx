// @ts-nocheck
import React, { useState, useEffect } from 'react';
import '../../styles/Admin.css';

const AdminContact = () => {
  const [contactData, setContactData] = useState({
    heroTitle: 'Contact Us',
    heroSubtitle: 'Get in touch with us',
    formTitle: 'Send Us a Message',
    formDescription: 'We\'d love to hear from you. Send us a message and we\'ll respond as soon as possible.',
    contactInfoTitle: 'Contact Information',
    addressTitle: 'Address',
    addressText: 'Gram Panchayat Nandini, Village Nandini, District Nandini, State, PIN 123456',
    phoneTitle: 'Phone',
    phoneText: '+91 12345 67890',
    emailTitle: 'Email',
    emailText: 'info@nandini-grampanchayat.com',
    officeHoursTitle: 'Office Hours',
    officeHoursText: 'Monday to Friday: 9:00 AM - 5:00 PM',
  });
  const [messages, setMessages] = useState([]);
  const [isEditingContact, setIsEditingContact] = useState(false);
  const [loading, setLoading] = useState(false);

  // Fetch contact data and messages
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        const [contactRes, messagesRes] = await Promise.all([
          fetch('http://localhost:54112/api/contact', {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          }),
          fetch('http://localhost:54112/api/contact/messages', {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          })
        ]);
        if (contactRes.ok) {
          const contact = await contactRes.json();
          setContactData(contact);
        }
        if (messagesRes.ok) {
          const msgs = await messagesRes.json();
          // Ensure msgs is an array
          const messagesData = Array.isArray(msgs) ? msgs : [];
          setMessages(messagesData);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        // Set messages to empty array on error to prevent .map() errors
        setMessages([]);
      }
    };
    fetchData();
  }, []);

  // Handle contact submit
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('You must be logged in as admin to update content. Please login first.');
        setLoading(false);
        return;
      }
      const response = await fetch('http://localhost:54112/api/contact', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(contactData),
      });
      if (response.ok) {
        alert('Contact information updated successfully!');
        setIsEditingContact(false);
      } else {
        const text = await response.text();
        if (text === '"Invalid token"') {
          alert('Token expired. Please login again.');
        } else {
          alert('Failed to update contact information');
        }
      }
    } catch (error) {
      console.error('Error updating contact:', error);
      alert('Error updating contact information');
    } finally {
      setLoading(false);
    }
  };

  // Mark message as read
  const markAsRead = async (id) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:54112/api/contact/messages/${id}/read`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        setMessages(prev => prev.map(msg => msg._id === id ? { ...msg, isRead: true } : msg));
      }
    } catch (error) {
      console.error('Error marking message as read:', error);
    }
  };

  // Delete message
  const deleteMessage = async (id) => {
    /* eslint-disable-next-line no-restricted-globals */
    if (!confirm('Are you sure you want to delete this message?')) return;
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:54112/api/contact/messages/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        setMessages(prev => prev.filter(msg => msg._id !== id));
        alert('Message deleted successfully!');
      }
    } catch (error) {
      console.error('Error deleting message:', error);
      alert('Error deleting message');
    }
  };

  // UI STYLING CONSTANTS (Matched to AdminNotices)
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
          <i className="fas fa-address-book me-2 text-primary"></i>
          Contact Management
        </h3>
        <small className="text-muted">Manage info & messages</small>
      </div>

      {/* Contact Information Management */}
      <div className="row mb-4">
        <div className="col-12">
          <div style={cardStyles.card}>
            <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2">
              <h5 className="mb-0 fw-bold" style={{ color: '#2c3e50' }}>
                <i className="fas fa-info-circle me-2 text-secondary"></i>
                Contact Information
              </h5>
              <button
                type="button"
                className={`btn btn-sm ${isEditingContact ? 'btn-light border' : 'admin-btn-primary'}`}
                onClick={() => setIsEditingContact(!isEditingContact)}
              >
                {isEditingContact ? <i className="fas fa-times"></i> : <><i className="fas fa-edit me-2"></i>Edit Info</>}
              </button>
            </div>

            <div className="card-body p-0">
              {!isEditingContact ? (
                <div className="row g-4">
                  <div className="col-md-6">
                    <div className="p-3 bg-light rounded-3 h-100 border">
                      <h6 className="text-primary fw-bold">Hero Title</h6>
                      <p className="mb-0 text-muted">{contactData.heroTitle}</p>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="p-3 bg-light rounded-3 h-100 border">
                      <h6 className="text-success fw-bold">Hero Subtitle</h6>
                      <p className="mb-0 text-muted">{contactData.heroSubtitle}</p>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="p-3 bg-light rounded-3 h-100 border">
                      <h6 className="text-info fw-bold">Form Title</h6>
                      <p className="mb-0 text-muted">{contactData.formTitle}</p>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="p-3 bg-light rounded-3 h-100 border">
                      <h6 className="text-warning fw-bold">Form Description</h6>
                      <p className="mb-0 text-muted">{contactData.formDescription}</p>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="p-3 bg-light rounded-3 h-100 border">
                      <h6 className="text-secondary fw-bold">Address</h6>
                      <p className="mb-0 text-muted">{contactData.addressText}</p>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="p-3 bg-light rounded-3 h-100 border">
                      <h6 className="text-primary fw-bold">Phone</h6>
                      <p className="mb-0 text-muted">{contactData.phoneText}</p>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="p-3 bg-light rounded-3 h-100 border">
                      <h6 className="text-success fw-bold">Email</h6>
                      <p className="mb-0 text-muted">{contactData.emailText}</p>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="p-3 bg-light rounded-3 h-100 border">
                      <h6 className="text-info fw-bold">Office Hours</h6>
                      <p className="mb-0 text-muted">{contactData.officeHoursText}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label small fw-bold">Hero Title</label>
                      <input
                        type="text"
                        className="form-control"
                        value={contactData.heroTitle}
                        onChange={(e) => setContactData(prev => ({ ...prev, heroTitle: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-bold">Hero Subtitle</label>
                      <input
                        type="text"
                        className="form-control"
                        value={contactData.heroSubtitle}
                        onChange={(e) => setContactData(prev => ({ ...prev, heroSubtitle: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-bold">Form Title</label>
                      <input
                        type="text"
                        className="form-control"
                        value={contactData.formTitle}
                        onChange={(e) => setContactData(prev => ({ ...prev, formTitle: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-bold">Form Description</label>
                      <textarea
                        className="form-control"
                        rows="1"
                        value={contactData.formDescription}
                        onChange={(e) => setContactData(prev => ({ ...prev, formDescription: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-bold">Address</label>
                      <textarea
                        className="form-control"
                        rows="2"
                        value={contactData.addressText}
                        onChange={(e) => setContactData(prev => ({ ...prev, addressText: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-bold">Phone</label>
                      <input
                        type="text"
                        className="form-control"
                        value={contactData.phoneText}
                        onChange={(e) => setContactData(prev => ({ ...prev, phoneText: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-bold">Email</label>
                      <input
                        type="email"
                        className="form-control"
                        value={contactData.emailText}
                        onChange={(e) => setContactData(prev => ({ ...prev, emailText: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-bold">Office Hours</label>
                      <input
                        type="text"
                        className="form-control"
                        value={contactData.officeHoursText}
                        onChange={(e) => setContactData(prev => ({ ...prev, officeHoursText: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="col-12 mt-4 d-flex gap-2">
                      <button type="submit" className="btn admin-btn-primary" disabled={loading}>
                        {loading ? (
                          <><span className="spinner-border spinner-border-sm me-2" role="status"></span>Updating...</>
                        ) : (
                          <><i className="fas fa-save me-2"></i>Update Contact Info</>
                        )}
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => setIsEditingContact(false)}
                      >
                        <i className="fas fa-times me-2"></i>Cancel
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* User Messages Management */}
      <div className="row">
        <div className="col-12">
          <div style={cardStyles.card}>
            <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2">
              <h5 className="mb-0 fw-bold" style={{ color: '#2c3e50' }}>
                <i className="fas fa-envelope me-2 text-secondary"></i>
                User Messages ({messages.length})
              </h5>
            </div>

            <div className="card-body p-0">
              {messages.length === 0 ? (
                <div className="text-center py-5">
                  <i className="fas fa-inbox fa-3x text-muted mb-3 opacity-50"></i>
                  <p className="text-muted fw-semibold">No messages yet.</p>
                </div>
              ) : (
                <div className="row g-3">
                  {messages.map((msg) => (
                    <div key={msg._id} className="col-12">
                      <div className={`p-3 rounded-3 border ${msg.isRead ? 'bg-light' : 'bg-white border-primary shadow-sm'}`} style={{ transition: 'all 0.2s' }}>
                        <div className="d-flex justify-content-between align-items-start mb-2">
                          <div>
                            <h6 className="mb-1 fw-bold text-dark">
                              {msg.name} <span className="text-muted fw-normal small">({msg.email})</span>
                              {!msg.isRead && <span className="badge bg-primary ms-2 rounded-pill">New</span>}
                            </h6>
                            <p className="mb-0 fw-semibold text-secondary small">{msg.subject}</p>
                          </div>
                          <div className="d-flex gap-2">
                            {!msg.isRead && (
                              <button
                                className="btn btn-sm btn-outline-primary"
                                onClick={() => markAsRead(msg._id)}
                                title="Mark as Read"
                              >
                                <i className="fas fa-check"></i>
                              </button>
                            )}
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => deleteMessage(msg._id)}
                              title="Delete Message"
                            >
                              <i className="fas fa-trash"></i>
                            </button>
                          </div>
                        </div>

                        <div className="bg-white p-3 rounded-3 border-top border-light">
                          <p className="mb-2 text-dark">{msg.message}</p>
                          <div className="d-flex justify-content-between align-items-center mt-2 border-top pt-2">
                            {msg.phone && <small className="text-muted"><i className="fas fa-phone me-1"></i> {msg.phone}</small>}
                            <small className="text-muted ms-auto"><i className="far fa-clock me-1"></i> {new Date(msg.createdAt).toLocaleString()}</small>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminContact;