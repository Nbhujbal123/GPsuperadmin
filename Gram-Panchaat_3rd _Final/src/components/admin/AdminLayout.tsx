// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import logo from '../../assets/images/logo-nav.png';
import '../../styles/Admin.css';

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [unreadMessages, setUnreadMessages] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();

  // Authentication Check
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/admin/login');
    }
  }, [navigate]);

  // Message Polling Logic
  useEffect(() => {
    const fetchUnreadMessages = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          const response = await fetch('http://localhost:54112/api/contact/messages', {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });
          if (response.ok) {
            const messages = await response.json();
            const unread = messages.filter(msg => !msg.isRead).length;
            setUnreadMessages(unread);
          }
        }
      } catch (error) {
        console.error('Error fetching unread messages:', error);
      }
    };
    fetchUnreadMessages();
    const interval = setInterval(fetchUnreadMessages, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('siteCode');
    localStorage.removeItem('username');

    const superToken = localStorage.getItem('superAdminToken');
    if (superToken) {
      navigate('/super-admin/dashboard');
      return;
    }

    navigate('/admin/login');
  };

  const menuItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: 'fas fa-tachometer-alt' },
    { path: '/admin/schemes', label: 'Schemes', icon: 'fas fa-file-contract' },
    { path: '/admin/notices', label: 'Notices', icon: 'fas fa-bullhorn' },
    { path: '/admin/gallery', label: 'Gallery', icon: 'fas fa-images' },
    { path: '/admin/contact', label: 'Contact', icon: 'fas fa-phone' },
  ];

  // UI Styles for Premium Look
  const styles = {
    wrapper: {
      minHeight: '100vh',
      backgroundColor: '#f8f9fa', // Clean light gray background
    },
    sidebar: {
      backgroundColor: '#1B5E20', // Matches Login Page Green
      color: '#fff',
      boxShadow: '4px 0 15px rgba(0,0,0,0.1)',
      zIndex: 1000,
    },
    logoContainer: {
      padding: '20px',
      borderBottom: '1px solid rgba(255,255,255,0.1)',
      backgroundColor: '#144d18', // Slightly darker green for header
    },
    navLink: (isActive) => ({
      color: isActive ? '#1B5E20' : 'rgba(255,255,255,0.85)',
      backgroundColor: isActive ? '#ffffff' : 'transparent',
      borderRadius: '8px',
      margin: '4px 0',
      padding: '12px 20px',
      textDecoration: 'none',
      display: 'flex',
      alignItems: 'center',
      fontWeight: isActive ? '600' : '400',
      transition: 'all 0.2s ease',
      boxShadow: isActive ? '0 4px 6px rgba(0,0,0,0.1)' : 'none'
    }),
    navbar: {
      backgroundColor: '#ffffff',
      boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
      height: '70px',
      top: '0px',
      zIndex: 900
    },
    mainContent: {
      paddingTop: '20px',
      paddingBottom: '20px'
    }
  };

  return (
    <div className="d-flex" style={styles.wrapper}>
      {/* Sidebar */}
      <div
        className={`admin-sidebar ${sidebarOpen ? 'show' : ''}`}
        style={styles.sidebar}
      >
        {/* Sidebar Header */}
        <div className="d-flex justify-content-between align-items-center" style={styles.logoContainer}>
          <div className="d-flex align-items-center gap-3">
            <img src={logo} alt="Admin Logo" style={{ width: '45px', height: '45px', objectFit: 'contain' }} />
            <span className="fw-bold h5 mb-0">Admin Portal</span>
          </div>
          <button className="btn btn-link text-white d-lg-none p-0" onClick={() => setSidebarOpen(false)}>
            <i className="fas fa-times fa-lg"></i>
          </button>
        </div>

        {/* Sidebar Menu */}
        <div className="p-3">
          <ul className="list-unstyled mb-0">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    style={styles.navLink(isActive)}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <i className={`${item.icon} me-3`} style={{ width: '20px', textAlign: 'center' }}></i>
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Sidebar Overlay for Mobile */}
      {sidebarOpen && (
        <div
          className="admin-sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          style={{ backgroundColor: 'rgba(0,0,0,0.5)', position: 'fixed', inset: 0, zIndex: 999 }}
        ></div>
      )}

      {/* Main Content Area */}
      <div className="admin-main-content flex-grow-1 d-flex flex-column w-100">

        {/* Top Navbar */}
        <nav className="navbar navbar-expand-lg px-4 sticky-top mt-0" style={styles.navbar}>
          <div className="container-fluid mt-0">
            <button
              className="btn btn-link d-lg-none me-2 p-0 text-dark"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <i className="fas fa-bars fa-lg"></i>
            </button>

            {/* Breadcrumb / Title (Optional) */}
            <span className="d-none d-md-block text-muted small text-uppercase fw-bold ls-1 " a>
              Gram Panchayat Administration
            </span>

            <div className="d-flex align-items-center ms-auto gap-3">
              {/* Notifications */}
              <button
                className="btn position-relative text-secondary p-2 rounded-circle hover-bg-light"
                onClick={() => navigate('/admin/contact')}
                title="Messages"
              >
                <i className="fas fa-bell fa-lg"></i>
                {unreadMessages > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger border border-white">
                    {unreadMessages}
                  </span>
                )}
              </button>

              <div className="vr h-50 mx-2 text-muted opacity-25"></div>

              {/* Logout */}
              <button
                className="btn btn-outline-danger btn-sm px-3 rounded-pill fw-semibold"
                onClick={handleLogout}
              >
                <i className="fas fa-sign-out-alt me-2"></i>Logout
              </button>
            </div>
          </div>
        </nav>

        {/* Dynamic Content */}
        <div className="admin-content" style={styles.mainContent}>
          <div className="container-fluid px-4">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;