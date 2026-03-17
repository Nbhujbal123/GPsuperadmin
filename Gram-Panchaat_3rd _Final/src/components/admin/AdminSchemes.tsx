// @ts-nocheck
import React, { useState, useEffect } from 'react';
import '../../styles/Admin.css';

const AdminSchemes = () => {
  const [schemesData, setSchemesData] = useState({
    heroTitle: 'Schemes',
    heroSubtitle: 'Government schemes for village development',
    projectsTitle: 'Projects',
    ongoingTab: 'Ongoing',
    completedTab: 'Completed',
    plannedTab: 'Planned',
    ongoingProjects: [],
    completedProjects: [],
    plannedProjects: [],
    availableSchemesTitle: 'Available Schemes',
    schemes: [],
    progressPhotosTitle: 'Progress Photographs',
    progressPhotos: []
  });
  const [isEditingHero, setIsEditingHero] = useState(false);
  const [isEditingProjects, setIsEditingProjects] = useState(false);
  const [isEditingSchemes, setIsEditingSchemes] = useState(false);
  const [isEditingPhotos, setIsEditingPhotos] = useState(false);
  const [loading, setLoading] = useState(false);

  // Fetch schemes data
  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        const token = localStorage.getItem('token');
        const siteCode = localStorage.getItem('siteCode') || 'gram-p';
        const response = await fetch(`http://localhost:54112/api/schemes?siteCode=${siteCode}`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (response.ok) {
          const data = await response.json();
          // Ensure arrays are properly initialized
          const safeData = {
            ...data,
            ongoingProjects: Array.isArray(data.ongoingProjects) ? data.ongoingProjects : [],
            completedProjects: Array.isArray(data.completedProjects) ? data.completedProjects : [],
            plannedProjects: Array.isArray(data.plannedProjects) ? data.plannedProjects : [],
            schemes: Array.isArray(data.schemes) ? data.schemes : [],
            progressPhotos: Array.isArray(data.progressPhotos) ? data.progressPhotos : []
          };
          setSchemesData(safeData);
        }
      } catch (error) {
        console.error('Error fetching schemes data:', error);
        // Set default empty arrays on error to prevent .map() errors
        setSchemesData({
          heroTitle: 'Schemes',
          heroSubtitle: 'Government schemes for village development',
          projectsTitle: 'Projects',
          ongoingTab: 'Ongoing',
          completedTab: 'Completed',
          plannedTab: 'Planned',
          ongoingProjects: [],
          completedProjects: [],
          plannedProjects: [],
          availableSchemesTitle: 'Available Schemes',
          schemes: [],
          progressPhotosTitle: 'Progress Photographs',
          progressPhotos: []
        });
      }
    };
    fetchSchemes();
  }, []);

  // Handle hero submit
  const handleHeroSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const siteCode = localStorage.getItem('siteCode') || 'gram-p';
      if (!token) {
        alert('You must be logged in as admin to update content. Please login first.');
        setLoading(false);
        return;
      }
      const response = await fetch(`http://localhost:54112/api/schemes?siteCode=${siteCode}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(schemesData),
      });
      if (response.ok) {
        alert('Schemes hero updated successfully!');
        setIsEditingHero(false);
      } else {
        const text = await response.text();
        if (text === '"Invalid token"') {
          alert('Token expired. Please login again.');
        } else {
          alert('Failed to update schemes hero');
        }
      }
    } catch (error) {
      console.error('Error updating schemes hero:', error);
      alert('Error updating schemes hero');
    } finally {
      setLoading(false);
    }
  };

  // Handle projects submit
  const handleProjectsSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const siteCode = localStorage.getItem('siteCode') || 'gram-p';
      if (!token) {
        alert('You must be logged in as admin to update content. Please login first.');
        setLoading(false);
        return;
      }
      const response = await fetch(`http://localhost:54112/api/schemes?siteCode=${siteCode}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(schemesData),
      });
      if (response.ok) {
        alert('Projects updated successfully!');
        setIsEditingProjects(false);
      } else {
        const text = await response.text();
        if (text === '"Invalid token"') {
          alert('Token expired. Please login again.');
        } else {
          alert('Failed to update projects');
        }
      }
    } catch (error) {
      console.error('Error updating projects:', error);
      alert('Error updating projects');
    } finally {
      setLoading(false);
    }
  };

  // Handle schemes submit
  const handleSchemesSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const siteCode = localStorage.getItem('siteCode') || 'gram-p';
      if (!token) {
        alert('You must be logged in as admin to update content. Please login first.');
        setLoading(false);
        return;
      }
      const response = await fetch(`http://localhost:54112/api/schemes?siteCode=${siteCode}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(schemesData),
      });
      if (response.ok) {
        alert('Schemes updated successfully!');
        setIsEditingSchemes(false);
      } else {
        const text = await response.text();
        if (text === '"Invalid token"') {
          alert('Token expired. Please login again.');
        } else {
          alert('Failed to update schemes');
        }
      }
    } catch (error) {
      console.error('Error updating schemes:', error);
      alert('Error updating schemes');
    } finally {
      setLoading(false);
    }
  };

  // Handle photos submit
  const handlePhotosSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const siteCode = localStorage.getItem('siteCode') || 'gram-p';
      if (!token) {
        alert('You must be logged in as admin to update content. Please login first.');
        setLoading(false);
        return;
      }
      const response = await fetch(`http://localhost:54112/api/schemes?siteCode=${siteCode}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(schemesData),
      });
      if (response.ok) {
        alert('Progress photos updated successfully!');
        setIsEditingPhotos(false);
      } else {
        const text = await response.text();
        if (text === '"Invalid token"') {
          alert('Token expired. Please login again.');
        } else {
          alert('Failed to update progress photos');
        }
      }
    } catch (error) {
      console.error('Error updating progress photos:', error);
      alert('Error updating progress photos');
    } finally {
      setLoading(false);
    }
  };

  // Helper functions
  const updateProject = (type, index, field, value) => {
    setSchemesData(prev => ({
      ...prev,
      [type]: prev[type].map((project, i) => i === index ? { ...project, [field]: value } : project)
    }));
  };

  const updateScheme = (index, field, value) => {
    setSchemesData(prev => ({
      ...prev,
      schemes: prev.schemes.map((scheme, i) => i === index ? { ...scheme, [field]: value } : scheme)
    }));
  };

  const updatePhoto = (index, field, value) => {
    setSchemesData(prev => ({
      ...prev,
      progressPhotos: prev.progressPhotos.map((photo, i) => i === index ? { ...photo, [field]: value } : photo)
    }));
  };

  const addProject = (type) => {
    setSchemesData(prev => ({
      ...prev,
      [type]: [...prev[type], { title: '', description: '', status: type === 'ongoingProjects' ? 'Ongoing' : type === 'completedProjects' ? 'Completed' : 'Planned' }]
    }));
  };

  const removeProject = (type, index) => {
    setSchemesData(prev => ({
      ...prev,
      [type]: prev[type].filter((_, i) => i !== index)
    }));
  };

  const addScheme = () => {
    setSchemesData(prev => ({
      ...prev,
      schemes: [...prev.schemes, { title: '', description: '', eligibility: '', eligibilityValue: '', benefits: '', benefitsValue: '', application: '', applicationValue: '', moreInfo: '', moreInfoLink: '' }]
    }));
  };

  const removeScheme = (index) => {
    setSchemesData(prev => ({
      ...prev,
      schemes: prev.schemes.filter((_, i) => i !== index)
    }));
  };

  const addPhoto = () => {
    setSchemesData(prev => ({
      ...prev,
      progressPhotos: [...prev.progressPhotos, { image: '', title: '', description: '' }]
    }));
  };

  const removePhoto = (index) => {
    setSchemesData(prev => ({
      ...prev,
      progressPhotos: prev.progressPhotos.filter((_, i) => i !== index)
    }));
  };

  // Upload file function
  const uploadFile = async (file) => {
    const formData = new FormData();
    formData.append('image', file);
    const token = localStorage.getItem('token');
    const siteCode = localStorage.getItem('siteCode') || 'gram-p';
    const response = await fetch(`http://localhost:54112/api/schemes/upload?siteCode=${siteCode}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: formData
    });
    if (response.ok) {
      const data = await response.json();
      return data.imageUrl;
    } else {
      throw new Error('Upload failed');
    }
  };

  // UI STYLING CONSTANTS (Matched to AdminDashboard/Services/About)
  const cardStyles = {
    card: {
      border: 'none',
      borderRadius: '16px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
      backgroundColor: '#fff',
      overflow: 'hidden',
      height: '100%',
      padding: '20px'
    },
    innerCard: {
      border: 'none',
      borderRadius: '12px',
      backgroundColor: '#f8f9fa',
      padding: '15px',
      height: '100%'
    }
  };

  return (
    <div className="container-fluid px-4 py-3">
      {/* Header Section */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold mb-0" style={{ color: '#2c3e50' }}>
          <i className="fas fa-file-alt me-2 text-primary"></i>
          Schemes Management
        </h3>
        <span className="text-muted small">Manage schemes and projects</span>
      </div>

      {/* Hero Section Management */}
      <div className="row g-4 mb-4">
        <div className="col-12">
          <div style={cardStyles.card}>
            <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2">
              <h5 className="mb-0 fw-bold" style={{ color: '#2c3e50' }}>
                <i className="fas fa-star me-2 text-warning"></i>Hero Section
              </h5>
              <button
                type="button"
                className="btn admin-btn-primary btn-sm px-3"
                onClick={() => setIsEditingHero(!isEditingHero)}
              >
                <i className={`fas ${isEditingHero ? 'fa-times' : 'fa-edit'} me-2`}></i>
                {isEditingHero ? 'Cancel' : 'Edit Hero'}
              </button>
            </div>

            <div className="card-body p-0">
              {!isEditingHero ? (
                <div className="row g-4">
                  <div className="col-md-6">
                    <div style={cardStyles.innerCard}>
                      <h6 className="text-primary fw-bold text-uppercase small mb-2">Hero Title</h6>
                      <p className="mb-0 fw-semibold">{schemesData.heroTitle}</p>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div style={cardStyles.innerCard}>
                      <h6 className="text-success fw-bold text-uppercase small mb-2">Hero Subtitle</h6>
                      <p className="mb-0 text-muted">{schemesData.heroSubtitle}</p>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div style={cardStyles.innerCard}>
                      <h6 className="text-info fw-bold text-uppercase small mb-2">Projects Title</h6>
                      <p className="mb-0">{schemesData.projectsTitle}</p>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div style={cardStyles.innerCard}>
                      <h6 className="text-warning fw-bold text-uppercase small mb-2">Available Schemes Title</h6>
                      <p className="mb-0">{schemesData.availableSchemesTitle}</p>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div style={cardStyles.innerCard}>
                      <h6 className="text-secondary fw-bold text-uppercase small mb-2">Progress Photos Title</h6>
                      <p className="mb-0">{schemesData.progressPhotosTitle}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleHeroSubmit}>
                  <div className="row g-4">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label fw-bold small text-uppercase">Hero Title</label>
                        <input
                          type="text"
                          className="form-control"
                          value={schemesData.heroTitle}
                          onChange={(e) => setSchemesData(prev => ({ ...prev, heroTitle: e.target.value }))}
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label fw-bold small text-uppercase">Hero Subtitle</label>
                        <input
                          type="text"
                          className="form-control"
                          value={schemesData.heroSubtitle}
                          onChange={(e) => setSchemesData(prev => ({ ...prev, heroSubtitle: e.target.value }))}
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="mb-3">
                        <label className="form-label fw-bold small text-uppercase">Projects Title</label>
                        <input
                          type="text"
                          className="form-control"
                          value={schemesData.projectsTitle}
                          onChange={(e) => setSchemesData(prev => ({ ...prev, projectsTitle: e.target.value }))}
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="mb-3">
                        <label className="form-label fw-bold small text-uppercase">Available Schemes Title</label>
                        <input
                          type="text"
                          className="form-control"
                          value={schemesData.availableSchemesTitle}
                          onChange={(e) => setSchemesData(prev => ({ ...prev, availableSchemesTitle: e.target.value }))}
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="mb-3">
                        <label className="form-label fw-bold small text-uppercase">Progress Photos Title</label>
                        <input
                          type="text"
                          className="form-control"
                          value={schemesData.progressPhotosTitle}
                          onChange={(e) => setSchemesData(prev => ({ ...prev, progressPhotosTitle: e.target.value }))}
                          required
                        />
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="d-flex gap-2">
                        <button type="submit" className="btn admin-btn-primary" disabled={loading}>
                          {loading ? 'Updating...' : 'Save Changes'}
                        </button>
                        <button type="button" className="btn btn-light border" onClick={() => setIsEditingHero(false)}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Projects Management */}
      <div className="row g-4 mb-4">
        <div className="col-12">
          <div style={cardStyles.card}>
            <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2">
              <h5 className="mb-0 fw-bold" style={{ color: '#2c3e50' }}>
                <i className="fas fa-project-diagram me-2 text-info"></i>Projects
              </h5>
              <button
                type="button"
                className="btn admin-btn-primary btn-sm px-3"
                onClick={() => setIsEditingProjects(!isEditingProjects)}
              >
                <i className={`fas ${isEditingProjects ? 'fa-times' : 'fa-edit'} me-2`}></i>
                {isEditingProjects ? 'Cancel' : 'Edit Projects'}
              </button>
            </div>

            <div className="card-body p-0">
              {!isEditingProjects ? (
                <div className="row g-4">
                  <div className="col-md-4">
                    <h6 className="fw-bold text-primary mb-3"><i className="fas fa-spinner me-2"></i>Ongoing Projects ({schemesData.ongoingProjects.length})</h6>
                    <div className="d-flex flex-column gap-3">
                      {schemesData.ongoingProjects.map((project, index) => (
                        <div key={index} style={cardStyles.innerCard}>
                          <h6 className="text-primary fw-semibold">{project.title}</h6>
                          <p className="mb-0 text-muted small">{project.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="col-md-4">
                    <h6 className="fw-bold text-success mb-3"><i className="fas fa-check-circle me-2"></i>Completed Projects ({schemesData.completedProjects.length})</h6>
                    <div className="d-flex flex-column gap-3">
                      {schemesData.completedProjects.map((project, index) => (
                        <div key={index} style={cardStyles.innerCard}>
                          <h6 className="text-success fw-semibold">{project.title}</h6>
                          <p className="mb-0 text-muted small">{project.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="col-md-4">
                    <h6 className="fw-bold text-warning mb-3"><i className="fas fa-clock me-2"></i>Planned Projects ({schemesData.plannedProjects.length})</h6>
                    <div className="d-flex flex-column gap-3">
                      {schemesData.plannedProjects.map((project, index) => (
                        <div key={index} style={cardStyles.innerCard}>
                          <h6 className="text-warning fw-semibold">{project.title}</h6>
                          <p className="mb-0 text-muted small">{project.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleProjectsSubmit}>
                  <div className="row g-4">
                    <div className="col-md-4">
                      <h6 className="fw-bold text-primary mb-3">Ongoing Projects</h6>
                      {schemesData.ongoingProjects.map((project, index) => (
                        <div key={index} className="card p-3 mb-3 border-0 bg-light">
                          <div className="mb-2">
                            <label className="form-label small fw-bold">Title</label>
                            <input
                              type="text"
                              className="form-control form-control-sm"
                              value={project.title}
                              onChange={(e) => updateProject('ongoingProjects', index, 'title', e.target.value)}
                              required
                            />
                          </div>
                          <div className="mb-2">
                            <label className="form-label small fw-bold">Description</label>
                            <textarea
                              className="form-control form-control-sm"
                              rows="2"
                              value={project.description}
                              onChange={(e) => updateProject('ongoingProjects', index, 'description', e.target.value)}
                              required
                            />
                          </div>
                          {schemesData.ongoingProjects.length > 1 && (
                            <button type="button" className="btn btn-sm text-danger p-0" onClick={() => removeProject('ongoingProjects', index)}>
                              <i className="fas fa-trash me-1"></i>Remove
                            </button>
                          )}
                        </div>
                      ))}
                      <button type="button" className="btn btn-outline-primary btn-sm w-100" onClick={() => addProject('ongoingProjects')}>
                        <i className="fas fa-plus me-1"></i> Add Ongoing
                      </button>
                    </div>

                    <div className="col-md-4">
                      <h6 className="fw-bold text-success mb-3">Completed Projects</h6>
                      {schemesData.completedProjects.map((project, index) => (
                        <div key={index} className="card p-3 mb-3 border-0 bg-light">
                          <div className="mb-2">
                            <label className="form-label small fw-bold">Title</label>
                            <input
                              type="text"
                              className="form-control form-control-sm"
                              value={project.title}
                              onChange={(e) => updateProject('completedProjects', index, 'title', e.target.value)}
                              required
                            />
                          </div>
                          <div className="mb-2">
                            <label className="form-label small fw-bold">Description</label>
                            <textarea
                              className="form-control form-control-sm"
                              rows="2"
                              value={project.description}
                              onChange={(e) => updateProject('completedProjects', index, 'description', e.target.value)}
                              required
                            />
                          </div>
                          {schemesData.completedProjects.length > 1 && (
                            <button type="button" className="btn btn-sm text-danger p-0" onClick={() => removeProject('completedProjects', index)}>
                              <i className="fas fa-trash me-1"></i>Remove
                            </button>
                          )}
                        </div>
                      ))}
                      <button type="button" className="btn btn-outline-success btn-sm w-100" onClick={() => addProject('completedProjects')}>
                        <i className="fas fa-plus me-1"></i> Add Completed
                      </button>
                    </div>

                    <div className="col-md-4">
                      <h6 className="fw-bold text-warning mb-3">Planned Projects</h6>
                      {schemesData.plannedProjects.map((project, index) => (
                        <div key={index} className="card p-3 mb-3 border-0 bg-light">
                          <div className="mb-2">
                            <label className="form-label small fw-bold">Title</label>
                            <input
                              type="text"
                              className="form-control form-control-sm"
                              value={project.title}
                              onChange={(e) => updateProject('plannedProjects', index, 'title', e.target.value)}
                              required
                            />
                          </div>
                          <div className="mb-2">
                            <label className="form-label small fw-bold">Description</label>
                            <textarea
                              className="form-control form-control-sm"
                              rows="2"
                              value={project.description}
                              onChange={(e) => updateProject('plannedProjects', index, 'description', e.target.value)}
                              required
                            />
                          </div>
                          {schemesData.plannedProjects.length > 1 && (
                            <button type="button" className="btn btn-sm text-danger p-0" onClick={() => removeProject('plannedProjects', index)}>
                              <i className="fas fa-trash me-1"></i>Remove
                            </button>
                          )}
                        </div>
                      ))}
                      <button type="button" className="btn btn-outline-warning btn-sm w-100" onClick={() => addProject('plannedProjects')}>
                        <i className="fas fa-plus me-1"></i> Add Planned
                      </button>
                    </div>

                    <div className="col-12 mt-4">
                      <div className="d-flex gap-2">
                        <button type="submit" className="btn admin-btn-primary" disabled={loading}>
                          {loading ? 'Updating...' : 'Save Projects'}
                        </button>
                        <button type="button" className="btn btn-light border" onClick={() => setIsEditingProjects(false)}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Schemes Management */}
      <div className="row g-4 mb-4">
        <div className="col-12">
          <div style={cardStyles.card}>
            <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2">
              <h5 className="mb-0 fw-bold" style={{ color: '#2c3e50' }}>
                <i className="fas fa-list me-2 text-primary"></i>Available Schemes
              </h5>
              <button
                type="button"
                className="btn admin-btn-primary btn-sm px-3"
                onClick={() => setIsEditingSchemes(!isEditingSchemes)}
              >
                <i className={`fas ${isEditingSchemes ? 'fa-times' : 'fa-edit'} me-2`}></i>
                {isEditingSchemes ? 'Cancel' : 'Edit Schemes'}
              </button>
            </div>

            <div className="card-body p-0">
              {!isEditingSchemes ? (
                <div className="row g-4">
                  {schemesData.schemes.map((scheme, index) => (
                    <div key={index} className="col-md-6">
                      <div style={cardStyles.innerCard}>
                        <h6 className="text-primary fw-bold mb-2">{scheme.title}</h6>
                        <p className="mb-3 text-muted small">{scheme.description}</p>
                        <div className="small text-muted border-top pt-2">
                          <div className="row g-2">
                            <div className="col-6"><span className="fw-bold text-dark">Eligibility:</span> {scheme.eligibilityValue}</div>
                            <div className="col-6"><span className="fw-bold text-dark">Benefits:</span> {scheme.benefitsValue}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  {schemesData.schemes.length === 0 && <p className="text-muted text-center py-3">No schemes added yet.</p>}
                </div>
              ) : (
                <form onSubmit={handleSchemesSubmit}>
                  <div className="row g-4">
                    {schemesData.schemes.map((scheme, index) => (
                      <div key={index} className="col-md-6">
                        <div className="card p-3 border-0 bg-light h-100">
                          <div className="d-flex justify-content-between mb-3">
                            <span className="badge bg-secondary">Scheme {index + 1}</span>
                            {schemesData.schemes.length > 1 && (
                              <button type="button" className="btn btn-sm text-danger p-0" onClick={() => removeScheme(index)}>
                                <i className="fas fa-trash"></i>
                              </button>
                            )}
                          </div>

                          <div className="mb-3">
                            <label className="form-label small fw-bold">Title</label>
                            <input
                              type="text"
                              className="form-control"
                              value={scheme.title}
                              onChange={(e) => updateScheme(index, 'title', e.target.value)}
                              required
                            />
                          </div>
                          <div className="mb-3">
                            <label className="form-label small fw-bold">Description</label>
                            <textarea
                              className="form-control"
                              rows="2"
                              value={scheme.description}
                              onChange={(e) => updateScheme(index, 'description', e.target.value)}
                              required
                            />
                          </div>
                          <div className="row g-2">
                            <div className="col-md-6 mb-2">
                              <label className="form-label small fw-bold">Eligibility Label</label>
                              <input
                                type="text"
                                className="form-control form-control-sm"
                                value={scheme.eligibility}
                                onChange={(e) => updateScheme(index, 'eligibility', e.target.value)}
                                required
                              />
                            </div>
                            <div className="col-md-6 mb-2">
                              <label className="form-label small fw-bold">Eligibility Value</label>
                              <input
                                type="text"
                                className="form-control form-control-sm"
                                value={scheme.eligibilityValue}
                                onChange={(e) => updateScheme(index, 'eligibilityValue', e.target.value)}
                                required
                              />
                            </div>
                            <div className="col-md-6 mb-2">
                              <label className="form-label small fw-bold">Benefits Label</label>
                              <input
                                type="text"
                                className="form-control form-control-sm"
                                value={scheme.benefits}
                                onChange={(e) => updateScheme(index, 'benefits', e.target.value)}
                                required
                              />
                            </div>
                            <div className="col-md-6 mb-2">
                              <label className="form-label small fw-bold">Benefits Value</label>
                              <input
                                type="text"
                                className="form-control form-control-sm"
                                value={scheme.benefitsValue}
                                onChange={(e) => updateScheme(index, 'benefitsValue', e.target.value)}
                                required
                              />
                            </div>
                            <div className="col-md-6 mb-2">
                              <label className="form-label small fw-bold">Application Label</label>
                              <input
                                type="text"
                                className="form-control form-control-sm"
                                value={scheme.application}
                                onChange={(e) => updateScheme(index, 'application', e.target.value)}
                                required
                              />
                            </div>
                            <div className="col-md-6 mb-2">
                              <label className="form-label small fw-bold">Application Value</label>
                              <input
                                type="text"
                                className="form-control form-control-sm"
                                value={scheme.applicationValue}
                                onChange={(e) => updateScheme(index, 'applicationValue', e.target.value)}
                                required
                              />
                            </div>
                            <div className="col-md-6 mb-2">
                              <label className="form-label small fw-bold">More Info Label</label>
                              <input
                                type="text"
                                className="form-control form-control-sm"
                                value={scheme.moreInfo}
                                onChange={(e) => updateScheme(index, 'moreInfo', e.target.value)}
                                required
                              />
                            </div>
                            <div className="col-md-6 mb-2">
                              <label className="form-label small fw-bold">More Info Link</label>
                              <input
                                type="text"
                                className="form-control form-control-sm"
                                value={scheme.moreInfoLink}
                                onChange={(e) => updateScheme(index, 'moreInfoLink', e.target.value)}
                                required
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                    <div className="col-12">
                      <button type="button" className="btn btn-outline-primary btn-sm mb-3" onClick={addScheme}>
                        <i className="fas fa-plus me-1"></i> Add Scheme
                      </button>
                      <div className="d-flex gap-2">
                        <button type="submit" className="btn admin-btn-primary" disabled={loading}>
                          {loading ? 'Updating...' : 'Save Schemes'}
                        </button>
                        <button type="button" className="btn btn-light border" onClick={() => setIsEditingSchemes(false)}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Progress Photos Management */}
      <div className="row g-4 mb-4">
        <div className="col-12">
          <div style={cardStyles.card}>
            <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2">
              <h5 className="mb-0 fw-bold" style={{ color: '#2c3e50' }}>
                <i className="fas fa-images me-2 text-secondary"></i>Progress Photos
              </h5>
              <button
                type="button"
                className="btn admin-btn-primary btn-sm px-3"
                onClick={() => setIsEditingPhotos(!isEditingPhotos)}
              >
                <i className={`fas ${isEditingPhotos ? 'fa-times' : 'fa-edit'} me-2`}></i>
                {isEditingPhotos ? 'Cancel' : 'Edit Photos'}
              </button>
            </div>

            <div className="card-body p-0">
              {!isEditingPhotos ? (
                <div className="row g-4">
                  {schemesData.progressPhotos.map((photo, index) => (
                    <div key={index} className="col-md-4">
                      <div style={cardStyles.innerCard}>
                        <div className="mb-3 bg-white rounded-3 overflow-hidden shadow-sm" style={{ height: '180px' }}>
                          {photo.image ? (
                            <img src={`http://localhost:54112${photo.image}`} alt={photo.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          ) : (
                            <div className="d-flex align-items-center justify-content-center h-100 bg-secondary bg-opacity-10 text-muted">
                              <i className="fas fa-image fa-2x"></i>
                            </div>
                          )}
                        </div>
                        <h6 className="text-primary fw-bold mb-1">{photo.title}</h6>
                        <p className="mb-0 text-muted small">{photo.description}</p>
                      </div>
                    </div>
                  ))}
                  {schemesData.progressPhotos.length === 0 && <p className="text-muted text-center py-3">No photos added yet.</p>}
                </div>
              ) : (
                <form onSubmit={handlePhotosSubmit}>
                  <div className="row g-4">
                    {schemesData.progressPhotos.map((photo, index) => (
                      <div key={index} className="col-md-6">
                        <div className="card p-3 border-0 bg-light h-100">
                          <div className="d-flex justify-content-between mb-2">
                            <span className="badge bg-secondary">Photo {index + 1}</span>
                            {schemesData.progressPhotos.length > 1 && (
                              <button type="button" className="btn btn-sm text-danger p-0" onClick={() => removePhoto(index)}>
                                <i className="fas fa-trash"></i>
                              </button>
                            )}
                          </div>

                          <div className="mb-2">
                            <label className="form-label small fw-bold">Upload Image</label>
                            <input
                              type="file"
                              className="form-control"
                              accept="image/*"
                              onChange={async (e) => {
                                const file = e.target.files[0];
                                if (file) {
                                  try {
                                    const imageUrl = await uploadFile(file);
                                    updatePhoto(index, 'image', imageUrl);
                                  } catch (error) {
                                    alert('Upload failed');
                                  }
                                }
                              }}
                            />
                            {photo.image && (
                              <div className="mt-2 p-1 bg-white border rounded" style={{ width: 'fit-content' }}>
                                <img src={`http://localhost:54112${photo.image}`} alt="Preview" style={{ width: '100px', height: '80px', objectFit: 'cover' }} />
                              </div>
                            )}
                          </div>
                          <div className="mb-2">
                            <label className="form-label small fw-bold">Title</label>
                            <input
                              type="text"
                              className="form-control"
                              value={photo.title}
                              onChange={(e) => updatePhoto(index, 'title', e.target.value)}
                              required
                            />
                          </div>
                          <div className="mb-2">
                            <label className="form-label small fw-bold">Description</label>
                            <textarea
                              className="form-control"
                              rows="2"
                              value={photo.description}
                              onChange={(e) => updatePhoto(index, 'description', e.target.value)}
                              required
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                    <div className="col-12">
                      <button type="button" className="btn btn-outline-primary btn-sm mb-3" onClick={addPhoto}>
                        <i className="fas fa-plus me-1"></i> Add Photo
                      </button>
                      <div className="d-flex gap-2">
                        <button type="submit" className="btn admin-btn-primary" disabled={loading}>
                          {loading ? 'Updating...' : 'Save Photos'}
                        </button>
                        <button type="button" className="btn btn-light border" onClick={() => setIsEditingPhotos(false)}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSchemes;