// @ts-nocheck
import React, { useState, useEffect } from 'react';
import '../../styles/Admin.css';

const AdminGallery = () => {
  const [gallery, setGallery] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({ title: '', image: '' });
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const response = await fetch('http://localhost:54112/api/gallery', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await response.json();
      // Ensure data is an array
      const galleryData = Array.isArray(data) ? data : [];
      setGallery(galleryData);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching gallery:', error);
      // Set gallery to empty array on error to prevent .map() errors
      setGallery([]);
      setLoading(false);
    }
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploading(true);
      const formDataUpload = new FormData();
      formDataUpload.append('image', file);

      try {
        const response = await fetch('http://localhost:54112/api/gallery/upload', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
          },
          body: formDataUpload,
        });
        const data = await response.json();
        setFormData({ ...formData, image: data.imageUrl });
      } catch (error) {
        console.error('Error uploading image:', error);
      } finally {
        setUploading(false);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = editingItem
        ? `http://localhost:54112/api/gallery/${editingItem._id}`
        : 'http://localhost:54112/api/gallery';
      const method = editingItem ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        fetchGallery();
        setShowForm(false);
        setEditingItem(null);
        setFormData({ title: '', image: '' });
      } else {
        alert('Failed to save gallery item');
      }
    } catch (error) {
      console.error('Error saving gallery item:', error);
      alert('Error saving gallery item. Please try again.');
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData(item);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this gallery item?')) {
      try {
        const response = await fetch(`http://localhost:54112/api/gallery/${id}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
          },
        });
        if (response.ok) {
          fetchGallery();
        } else {
          alert('Failed to delete gallery item');
        }
      } catch (error) {
        console.error('Error deleting gallery item:', error);
        alert('Error deleting gallery item. Please try again.');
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
    },
    innerCard: {
      border: 'none',
      borderRadius: '12px',
      backgroundColor: '#f8f9fa',
      padding: '10px',
      height: '100%',
      transition: 'transform 0.2s',
    }
  };

  return (
    <div className="container-fluid px-4 py-3">
      {/* Header Section */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold mb-0" style={{ color: '#2c3e50' }}>
          <i className="fas fa-images me-2 text-primary"></i>
          Gallery Management
        </h3>
        <button
          className="btn admin-btn-primary d-flex align-items-center px-3"
          onClick={() => setShowForm(true)}
        >
          <i className="fas fa-plus me-2"></i>Add Image
        </button>
      </div>

      {/* Form Section */}
      {showForm && (
        <div className="row mb-4">
          <div className="col-12">
            <div style={cardStyles.card}>
              <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2">
                <h5 className="mb-0 fw-bold" style={{ color: '#2c3e50' }}>
                  <i className={`fas ${editingItem ? 'fa-edit' : 'fa-plus-circle'} me-2 text-warning`}></i>
                  {editingItem ? 'Edit Image' : 'Add New Image'}
                </h5>
                <button
                  type="button"
                  className="btn btn-light btn-sm border"
                  onClick={() => {
                    setShowForm(false);
                    setEditingItem(null);
                    setFormData({ title: '', image: '' });
                  }}
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="row g-4">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label small fw-bold">Title</label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label small fw-bold">Upload Image</label>
                      <input
                        type="file"
                        className="form-control"
                        accept="image/*"
                        onChange={handleFileChange}
                        required={!editingItem}
                      />
                      {uploading && <div className="text-primary small mt-2"><span className="spinner-border spinner-border-sm me-2"></span>Uploading...</div>}
                    </div>
                  </div>

                  <div className="col-md-6 d-flex justify-content-center align-items-center">
                    {formData.image ? (
                      <div className="p-2 border rounded bg-light">
                        <img
                          src={`http://localhost:54112${formData.image}`}
                          alt="Preview"
                          style={{ maxHeight: '200px', maxWidth: '100%', objectFit: 'contain', borderRadius: '8px' }}
                        />
                      </div>
                    ) : (
                      <div className="text-muted border rounded p-5 bg-light">
                        <i className="fas fa-image fa-2x mb-2 d-block text-center"></i>
                        <span className="small">No image selected</span>
                      </div>
                    )}
                  </div>

                  <div className="col-12">
                    <div className="d-flex gap-2">
                      <button type="submit" className="btn admin-btn-primary" disabled={uploading}>
                        <i className="fas fa-save me-2"></i>{editingItem ? 'Update' : 'Save'}
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => {
                          setShowForm(false);
                          setEditingItem(null);
                          setFormData({ title: '', image: '' });
                        }}
                      >
                        <i className="fas fa-times me-2"></i>Cancel
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Gallery List Section */}
      <div className="row">
        <div className="col-12">
          <div style={cardStyles.card}>
            <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2">
              <h5 className="mb-0 fw-bold" style={{ color: '#2c3e50' }}>
                <i className="fas fa-list me-2 text-secondary"></i>All Gallery Images
              </h5>
            </div>

            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : gallery.length === 0 ? (
              <div className="text-center py-5">
                <i className="fas fa-images fa-3x text-muted mb-3 opacity-50"></i>
                <p className="text-muted fw-semibold">No images found in gallery</p>
              </div>
            ) : (
              <div className="row g-4">
                {gallery.map((item) => (
                  <div key={item._id} className="col-md-3 col-sm-6">
                    <div style={cardStyles.innerCard} className="d-flex flex-column">
                      <div className="mb-3 bg-white rounded-3 overflow-hidden shadow-sm position-relative" style={{ height: '200px' }}>
                        <img
                          src={`http://localhost:54112${item.image}`}
                          alt={item.title}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </div>

                      <h6 className="fw-bold text-dark text-truncate mb-3 px-1" title={item.title}>
                        {item.title}
                      </h6>

                      <div className="mt-auto d-flex gap-2">
                        <button
                          className="btn btn-sm btn-outline-primary flex-grow-1"
                          onClick={() => handleEdit(item)}
                        >
                          <i className="fas fa-edit me-1"></i> Edit
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger flex-grow-1"
                          onClick={() => handleDelete(item._id)}
                        >
                          <i className="fas fa-trash me-1"></i> Delete
                        </button>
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
  );
};

export default AdminGallery;