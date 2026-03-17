// @ts-nocheck
import React, { useState, useEffect } from "react";
import "../../styles/global.css";

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const response = await fetch("http://localhost:54112/api/gallery");
        const data = await response.json();
        setImages(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching gallery:", error);
        setLoading(false);
      }
    };
    fetchGallery();
  }, []);

  return (
    <section className="gallery-section py-5">
      <div className="container">
        <div className="text-center mb-4">
          <h2 className="section-title">Gallery</h2>
          <p className="section-subtitle">Explore our village through images</p>
        </div>
        {loading ? (
          <div className="text-center py-4">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : images.length === 0 ? (
          <div className="text-center py-4">
            <p>No images available</p>
          </div>
        ) : (
          <div className="row g-3 justify-content-center">
            {images.map((item) => (
              <div key={item._id} className="col-lg-4 col-md-6 col-12">
                <div
                  className="gallery-item"
                  onClick={() => {
                    setSelectedImage(item);
                    setIsModalOpen(true);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  <img
                    src={`http://localhost:54112${item.image}`}
                    alt={item.title}
                    className="img-fluid rounded"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {isModalOpen && (
        <>
          <div
            className="modal fade show"
            style={{ display: "block" }}
            onClick={() => setIsModalOpen(false)}
            tabIndex="-1"
          >
            <div
              className="modal-dialog modal-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">{selectedImage.title}</h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setIsModalOpen(false)}
                  ></button>
                </div>
                <div className="modal-body text-center">
                  <img
                    src={`http://localhost:54112${selectedImage.image}`}
                    alt={selectedImage.title}
                    className="img-fluid"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show"></div>
        </>
      )}
    </section>
  );
};

export default Gallery;
