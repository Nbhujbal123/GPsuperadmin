// @ts-nocheck
import React, { useState, useEffect } from 'react';
import '../../styles/Admin.css';

const AdminMedia = () => {
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFiles();
  }, []);

  const fetchFiles = async () => {
    try {
      const response = await fetch('http://localhost:54112/api/media', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await response.json();
      setFiles(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching files:', error);
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      const response = await fetch('http://localhost:54112/api/media/upload', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: formData,
      });

      if (response.ok) {
        fetchFiles();
        setSelectedFile(null);
        // Reset file input
        document.getElementById('fileInput').value = '';
      } else {
        alert('Failed to upload file');
      }
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('Error uploading file. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this file?')) {
      try {
        const response = await fetch(`http://localhost:54112/api/media/${id}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          },
        });
        if (response.ok) {
          fetchFiles();
        } else {
          alert('Failed to delete file');
        }
      } catch (error) {
        console.error('Error deleting file:', error);
        alert('Error deleting file. Please try again.');
      }
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0 fw-bold" style={{ color: 'var(--admin-primary)' }}>
          <i className="fas fa-photo-video me-2"></i>Media Management
        </h2>
      </div>

      {/* Upload Section */}
      <div className="admin-card mb-4 p-2">
        <div className="card-header rounded-2 p-2" style={{ backgroundColor: 'var(--admin-primary)', color: 'white' }}>
          <h5 className="mb-0">
            <i className="fas fa-upload me-2"></i>Upload New File
          </h5>
        </div>
        <div className="card-body p-3">
          <div className="row g-3 align-items-end">
            <div className="col-md-8">
              <label className="form-label fw-semibold">Select File</label>
              <input
                id="fileInput"
                type="file"
                className="form-control"
                onChange={handleFileChange}
                accept=".pdf,.jpg,.jpeg,.png"
              />
              <small className="text-muted">Supported formats: PDF, JPG, JPEG, PNG</small>
            </div>
            <div className="col-md-4 aa">
              <button
                className="btn admin-btn-primary w-75"
                onClick={handleUpload}
                disabled={!selectedFile || uploading}
              >
                {uploading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                    Uploading...
                  </>
                ) : (
                  <>
                    <i className="fas fa-cloud-upload-alt me-2"></i>Upload
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Files List */}
      <div className="admin-card">
        <div className="admin-card-header">
          <h5>
            <i className="fas fa-folder-open me-2"></i>Uploaded Files
          </h5>
        </div>
        <div className="card-body">
          {loading ? (
            <div className="text-center py-4">
              <div className="admin-spinner spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : files.length === 0 ? (
            <div className="text-center py-4">
              <i className="fas fa-folder-open fa-3x text-muted mb-3"></i>
              <p className="text-muted">No files uploaded yet</p>
            </div>
          ) : (
            <div className="row g-4 media-grid">
              {files.map((file) => (
                <div key={file._id} className="col-md-6 col-lg-4">
                  <div className="admin-card h-100">
                    <div className="card-body media-card-body text-center">
                      <div className="mb-3">
                        {file.type === 'image' ? (
                          <img
                            src={file.url}
                            alt={file.name}
                            className="img-fluid rounded media-preview"
                          />
                        ) : (
                          <div className="bg-light rounded p-4">
                            <i className="fas fa-file-pdf fa-3x text-danger"></i>
                          </div>
                        )}
                      </div>
                      <h6 className="card-title fw-semibold mb-2">{file.name}</h6>
                      <small className="text-muted d-block mb-3">
                        {new Date(file.createdAt).toLocaleDateString()}
                      </small>
                      <div className="d-flex gap-2 justify-content-center">
                        <a
                          href={file.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-sm admin-btn-primary"
                        >
                          <i className="fas fa-eye me-1"></i>View
                        </a>
                        <button
                          className="btn btn-sm admin-btn-danger"
                          onClick={() => handleDelete(file._id)}
                        >
                          <i className="fas fa-trash me-1"></i>Delete
                        </button>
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
  );
};

export default AdminMedia;