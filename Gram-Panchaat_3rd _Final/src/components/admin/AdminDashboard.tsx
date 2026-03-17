// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    schemes: 0,
    notices: 0,
    gallery: 0,
    messages:0 
  });
  const [recentMessages, setRecentMessages] = useState([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        const siteCode = localStorage.getItem('siteCode') || 'gram-p';
        if (token) {
          // Fetch schemes count
          const schemesRes = await fetch(`http://localhost:54112/api/schemes?siteCode=${siteCode}`, {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (schemesRes.ok) {
            const schemes = await schemesRes.json();
            setStats(prev => ({ ...prev, schemes: schemes.length }));
          }

          // Fetch notices count
          const noticesRes = await fetch(`http://localhost:54112/api/notices?siteCode=${siteCode}`, {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (noticesRes.ok) {
            const notices = await noticesRes.json();
            setStats(prev => ({ ...prev, notices: notices.length }));
          }

          // Fetch gallery count
          const galleryRes = await fetch(`http://localhost:54112/api/gallery?siteCode=${siteCode}`, {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (galleryRes.ok) {
            const gallery = await galleryRes.json();
            setStats(prev => ({ ...prev, gallery: gallery.length }));
          }

          // Fetch recent messages
          const messagesRes = await fetch('http://localhost:54112/api/contact/messages', {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (messagesRes.ok) {
            const messages = await messagesRes.json();
            setStats(prev => ({ ...prev, messages: messages.length }));
            setRecentMessages(messages.slice(0, 5)); // Show last 5 messages
          }
        }
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };

    fetchStats();
  }, []);

  const cardStyle = {
    minHeight: '180px',
    border: 'none',
    borderRadius: '15px',
    boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
    transition: 'all 0.3s ease'
  };

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <h2 className="mb-4 text-dark fw-bold">Admin Dashboard</h2>
          
          {/* Stats Cards */}
          <div className="row mb-5">
            <div className="col-md-3 mb-4">
              <Link to="/admin/schemes" className="text-decoration-none">
                <div
                  className="card text-white h-100"
                  style={{...cardStyle, background: 'linear-gradient(135deg, #E8F5E9 0%, #C8E6C9 100%)', color: '#1B5E20'}}
                >
                  <div className="card-body d-flex flex-column justify-content-center">
                    <div className="text-center">
                      <i className="fas fa-file-contract fa-3x mb-3" style={{color: '#2E7D32'}}></i>
                      <h3 className="card-title mb-2" style={{color: '#1B5E20'}}>{stats.schemes}</h3>
                      <h5 style={{color: '#1B5E20'}}>Schemes</h5>
                      <p className="card-text small" style={{color: '#388E3C'}}>Manage government schemes</p>
                    </div>
                  </div>
                </div>
              </Link>
            </div>

            <div className="col-md-3 mb-4">
              <Link to="/admin/notices" className="text-decoration-none">
                <div
                  className="card text-white h-100"
                  style={{...cardStyle, background: 'linear-gradient(135deg, #FFF3E0 0%, #FFE0B2 100%)', color: '#E65100'}}
                >
                  <div className="card-body d-flex flex-column justify-content-center">
                    <div className="text-center">
                      <i className="fas fa-bullhorn fa-3x mb-3" style={{color: '#F57C00'}}></i>
                      <h3 className="card-title mb-2" style={{color: '#E65100'}}>{stats.notices}</h3>
                      <h5 style={{color: '#E65100'}}>Notices</h5>
                      <p className="card-text small" style={{color: '#F57C00'}}>Post and manage notices</p>
                    </div>
                  </div>
                </div>
              </Link>
            </div>

            <div className="col-md-3 mb-4">
              <Link to="/admin/gallery" className="text-decoration-none">
                <div
                  className="card text-white h-100"
                  style={{...cardStyle, background: 'linear-gradient(135deg, #E3F2FD 0%, #BBDEFB 100%)', color: '#1565C0'}}
                >
                  <div className="card-body d-flex flex-column justify-content-center">
                    <div className="text-center">
                      <i className="fas fa-images fa-3x mb-3" style={{color: '#1976D2'}}></i>
                      <h3 className="card-title mb-2" style={{color: '#1565C0'}}>{stats.gallery}</h3>
                      <h5 style={{color: '#1565C0'}}>Gallery</h5>
                      <p className="card-text small" style={{color: '#1976D2'}}>Upload and manage images</p>
                    </div>
                  </div>
                </div>
              </Link>
            </div>

            <div className="col-md-3 mb-4">
              <Link to="/admin/contact" className="text-decoration-none">
                <div
                  className="card text-white h-100"
                  style={{...cardStyle, background: 'linear-gradient(135deg, #FCE4EC 0%, #F8BBD9 100%)', color: '#AD1457'}}
                >
                  <div className="card-body d-flex flex-column justify-content-center">
                    <div className="text-center">
                      <i className="fas fa-envelope fa-3x mb-3" style={{color: '#C2185B'}}></i>
                      <h3 className="card-title mb-2" style={{color: '#AD1457'}}>{stats.messages}</h3>
                      <h5 style={{color: '#AD1457'}}>Messages</h5>
                      <p className="card-text small" style={{color: '#C2185B'}}>View contact messages</p>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </div>

          {/* Recent Messages Section */}
          <div className="row">
            <div className="col-md-8">
              <div className="card shadow-sm border-0" style={{borderRadius: '15px', overflow: 'hidden'}}>
                <div className="card-header" style={{background: 'linear-gradient(135deg, #1B5E20 0%, #2E7D32 100%)', color: 'white', border: 'none'}}>
                  <h5 className="mb-0"><i className="fas fa-bell me-2"></i>Recent Messages</h5>
                </div>
                <div className="card-body" style={{backgroundColor: '#f8f9fa'}}>
                  {recentMessages.length > 0 ? (
                    <div className="table-responsive">
                      <table className="table table-hover mb-0">
                        <thead className="table-light">
                          <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Message</th>
                            <th>Date</th>
                          </tr>
                        </thead>
                        <tbody>
                          {recentMessages.map((msg, index) => (
                            <tr key={index}>
                              <td><strong>{msg.name}</strong></td>
                              <td>{msg.email}</td>
                              <td className="text-truncate" style={{maxWidth: '300px'}}>{msg.message}</td>
                              <td>{new Date(msg.createdAt).toLocaleDateString()}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className="text-muted mb-0 text-center py-4">No messages yet.</p>
                  )}
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card shadow-sm border-0 h-100" style={{borderRadius: '15px', overflow: 'hidden', minHeight: '400px'}}>
                <div className="card-header" style={{background: 'linear-gradient(135deg, #1B5E20 0%, #2E7D32 100%)', color: 'white', border: 'none'}}>
                  <h5 className="mb-0"><i className="fas fa-chart-bar me-2"></i>Quick Stats</h5>
                </div>
                <div className="card-body d-flex flex-column" style={{backgroundColor: '#f8f9fa'}}>
                  <div className="list-group list-group-flush flex-grow-1">
                    <div className="list-group-item d-flex justify-content-between align-items-center px-3 py-3">
                      <span><i className="fas fa-file-contract me-2 text-success"></i>Total Schemes</span>
                      <span className="badge bg-success rounded-pill">{stats.schemes}</span>
                    </div>
                    <div className="list-group-item d-flex justify-content-between align-items-center px-3 py-3">
                      <span><i className="fas fa-bullhorn me-2 text-warning"></i>Total Notices</span>
                      <span className="badge bg-warning rounded-pill">{stats.notices}</span>
                    </div>
                    <div className="list-group-item d-flex justify-content-between align-items-center px-3 py-3">
                      <span><i className="fas fa-images me-2 text-info"></i>Gallery Items</span>
                      <span className="badge bg-info rounded-pill">{stats.gallery}</span>
                    </div>
                    <div className="list-group-item d-flex justify-content-between align-items-center px-3 py-3">
                      <span><i className="fas fa-envelope me-2 text-danger"></i>Messages</span>
                      <span className="badge bg-danger rounded-pill">{stats.messages}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;