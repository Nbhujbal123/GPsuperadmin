// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { useTranslation } from "react-i18next";
import '../styles/global.css';
import Header from '../components/common/Header.tsx';
import Navbar from '../components/Navbar/Navbar.tsx';
import Footer from '../components/Footer/Footer.tsx';
import heroImg from '../assets/images/hero-sections-img.png';

const Schemes = () => {
  const { t } = useTranslation();
  const [schemesData, setSchemesData] = useState(null);

  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        const response = await fetch('http://localhost:54112/api/schemes');
        if (response.ok) {
          const data = await response.json();
          setSchemesData(data);
        }
      } catch (error) {
        console.error('Error fetching schemes data:', error);
      }
    };
    fetchSchemes();
  }, []);
  return (
    <div>
      <Header />
      <Navbar />
      <style>{`
        .hero-schemes {
          background: linear-gradient(to right, var(--primary), var(--accent)), url(${heroImg}) no-repeat center center / cover;
          color: white;
          padding: 60px 0;
          text-align: center;
        }
        .hero-schemes h1 {
          font-size: 3rem;
          margin-bottom: 10px;
        }
        .hero-schemes p {
          font-size: 1.2rem;
        }
        .schemes-section {
          padding: 60px 0;
          background: #f8f9fa;
        }
        .schemes-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 30px;
        }
        .scheme-card-item {
          display: flex;
        }
        .scheme-card {
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
          transition: transform 0.3s, box-shadow 0.3s;
          border: 1px solid #e9ecef;
          padding: 20px;
          height: 100%;
        }
        .scheme-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.15);
        }
        .scheme-title {
          color: var(--primary);
          font-weight: 600;
          margin-bottom: 15px;
          font-size: 1.25rem;
        }
        .scheme-description {
          color: #555;
          line-height: 1.6;
          margin: 0 0 15px 0;
        }
        .scheme-details p {
          font-size: 0.9rem;
          margin-bottom: 5px;
          color: #666;
        }
        .scheme-details a {
          color: var(--primary);
          text-decoration: none;
        }
        .scheme-details a:hover {
          text-decoration: underline;
        }
        .projects-section {
          background: #f8f9fa;
        }
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
        }
        .project-card {
          background: white;
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          transition: transform 0.3s;
        }
        .project-card:hover {
          transform: translateY(-5px);
        }
        .project-card h6 {
          color: var(--primary);
          margin-bottom: 10px;
        }
        .project-card p {
          color: #666;
          margin-bottom: 10px;
        }

        /* UPDATED TAB STYLES: FIXED HOVER AND ACTIVE TEXT COLOR */
        .nav-tabs .nav-link {
          color: #333 !important; 
          font-weight: 500;
          margin: 0 5px;
          border: 1px solid #dee2e6;
          transition: all 0.2s ease-in-out;
        }

        /* Forces text to white on hover AND when active */
        .nav-tabs .nav-link:hover,
        .nav-tabs .nav-link:focus,
        .nav-tabs .nav-link.active {
          background-color: #2E7D32 !important; 
          color: #ffffff !important; 
          border-color: #2E7D32 !important;
        }

        @media (max-width: 768px) {
          .hero-schemes h1 {
            font-size: 2rem;
          }
          .schemes-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          .projects-grid {
            grid-template-columns: 1fr;
          }
          .progress-photos-grid {
            grid-template-columns: 1fr;
          }
        }
        .progress-photos-section {
          background: #f8f9fa;
        }
      `}</style>
      <section className="hero-schemes">
        <div className="container">
          <h1>{schemesData?.heroTitle || t("schemes.page.heroTitle")}</h1>
          <p>{schemesData?.heroSubtitle || t("schemes.page.heroSubtitle")}</p>
        </div>
      </section>

      {/* Projects Section */}
      <section className="projects-section py-5 bg-white">
        <div className="container">
          <h3 className="section-title text-center mb-5" style={{color: '#333'}}>{schemesData?.projectsTitle || t("schemes.page.projectsTitle")}</h3>
          <ul className="nav nav-tabs justify-content-center mb-4" id="projectsTab" role="tablist">
            <li className="nav-item" role="presentation">
              <button className="nav-link active" id="ongoing-tab" data-bs-toggle="tab" data-bs-target="#ongoing" type="button" role="tab">{schemesData?.ongoingTab || t("schemes.page.ongoingTab")}</button>
            </li>
            <li className="nav-item" role="presentation">
              <button className="nav-link" id="completed-tab" data-bs-toggle="tab" data-bs-target="#completed" type="button" role="tab">{schemesData?.completedTab || t("schemes.page.completedTab")}</button>
            </li>
            <li className="nav-item" role="presentation">
              <button className="nav-link" id="planned-tab" data-bs-toggle="tab" data-bs-target="#planned" type="button" role="tab">{schemesData?.plannedTab || t("schemes.page.plannedTab")}</button>
            </li>
          </ul>
          <div className="tab-content" id="projectsTabContent">
            <div className="tab-pane fade show active" id="ongoing" role="tabpanel">
              <div className="projects-grid">
                {schemesData?.ongoingProjects && schemesData.ongoingProjects.length > 0 ? (
                  schemesData.ongoingProjects.map((project, index) => (
                    <div key={index} className="project-card">
                      <h6>{project.title}</h6>
                      <p>{project.description}</p>
                      <span className="badge bg-primary">{project.status}</span>
                    </div>
                  ))
                ) : (
                  <>
                    <div className="project-card">
                      <h6>{t("schemes.page.projects.ongoing.roadConstruction.title")}</h6>
                      <p>{t("schemes.page.projects.ongoing.roadConstruction.description")}</p>
                      <span className="badge bg-primary">{t("schemes.page.projects.ongoing.roadConstruction.status")}</span>
                    </div>
                    <div className="project-card">
                      <h6>{t("schemes.page.projects.ongoing.waterPipeline.title")}</h6>
                      <p>{t("schemes.page.projects.ongoing.waterPipeline.description")}</p>
                      <span className="badge bg-primary">{t("schemes.page.projects.ongoing.waterPipeline.status")}</span>
                    </div>
                    <div className="project-card">
                      <h6>{t("schemes.page.projects.ongoing.communityHall.title")}</h6>
                      <p>{t("schemes.page.projects.ongoing.communityHall.description")}</p>
                      <span className="badge bg-primary">{t("schemes.page.projects.ongoing.communityHall.status")}</span>
                    </div>
                  </>
                )}
              </div>
            </div>
            <div className="tab-pane fade" id="completed" role="tabpanel">
              <div className="projects-grid">
                {schemesData?.completedProjects && schemesData.completedProjects.length > 0 ? (
                  schemesData.completedProjects.map((project, index) => (
                    <div key={index} className="project-card">
                      <h6>{project.title}</h6>
                      <p>{project.description}</p>
                      <span className="badge bg-success">{project.status}</span>
                    </div>
                  ))
                ) : (
                  <>
                    <div className="project-card">
                      <h6>{t("schemes.page.projects.completed.solarLights.title")}</h6>
                      <p>{t("schemes.page.projects.completed.solarLights.description")}</p>
                      <span className="badge bg-success">{t("schemes.page.projects.completed.solarLights.status")}</span>
                    </div>
                    <div className="project-card">
                      <h6>{t("schemes.page.projects.completed.anganwadi.title")}</h6>
                      <p>{t("schemes.page.projects.completed.anganwadi.description")}</p>
                      <span className="badge bg-success">{t("schemes.page.projects.completed.anganwadi.status")}</span>
                    </div>
                    <div className="project-card">
                      <h6>{t("schemes.page.projects.completed.drainage.title")}</h6>
                      <p>{t("schemes.page.projects.completed.drainage.description")}</p>
                      <span className="badge bg-success">{t("schemes.page.projects.completed.drainage.status")}</span>
                    </div>
                  </>
                )}
              </div>
            </div>
            <div className="tab-pane fade" id="planned" role="tabpanel">
              <div className="projects-grid">
                {schemesData?.plannedProjects && schemesData.plannedProjects.length > 0 ? (
                  schemesData.plannedProjects.map((project, index) => (
                    <div key={index} className="project-card">
                      <h6>{project.title}</h6>
                      <p>{project.description}</p>
                      <span className="badge bg-warning">{project.status}</span>
                    </div>
                  ))
                ) : (
                  <>
                    <div className="project-card">
                      <h6>{t("schemes.page.projects.planned.schoolUpgrade.title")}</h6>
                      <p>{t("schemes.page.projects.planned.schoolUpgrade.description")}</p>
                      <span className="badge bg-warning">{t("schemes.page.projects.planned.schoolUpgrade.status")}</span>
                    </div>
                    <div className="project-card">
                      <h6>{t("schemes.page.projects.planned.digitalVillage.title")}</h6>
                      <p>{t("schemes.page.projects.planned.digitalVillage.description")}</p>
                      <span className="badge bg-warning">{t("schemes.page.projects.planned.digitalVillage.status")}</span>
                    </div>
                    <div className="project-card">
                      <h6>{t("schemes.page.projects.planned.greenVillage.title")}</h6>
                      <p>{t("schemes.page.projects.planned.greenVillage.description")}</p>
                      <span className="badge bg-warning">{t("schemes.page.projects.planned.greenVillage.status")}</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="schemes-section">
        <div className="container">
          <h3 className="section-title text-center mb-5">{schemesData?.availableSchemesTitle || t("schemes.page.availableSchemesTitle")}</h3>
          <div className="schemes-grid">
            {schemesData?.schemes && schemesData.schemes.length > 0 ? (
              schemesData.schemes.map((scheme, index) => (
                <div key={index} className="scheme-card-item">
                  <div className="scheme-card">
                    <h5 className="scheme-title">{scheme.title}</h5>
                    <p className="scheme-description">{scheme.description}</p>
                    <div className="scheme-details">
                      <p><strong>{scheme.eligibility}</strong> {scheme.eligibilityValue}</p>
                      <p><strong>{scheme.benefits}</strong> {scheme.benefitsValue}</p>
                      <p><strong>{scheme.application}</strong> {scheme.applicationValue}</p>
                      <p><strong>{scheme.moreInfo}</strong> <a href="#">{scheme.moreInfoLink}</a></p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <>
                <div className="scheme-card-item">
                  <div className="scheme-card">
                    <h5 className="scheme-title">{t("schemes.page.schemes.pmay.title")}</h5>
                    <p className="scheme-description">{t("schemes.page.schemes.pmay.description")}</p>
                    <div className="scheme-details">
                      <p><strong>{t("schemes.page.schemes.pmay.eligibility")}</strong> {t("schemes.page.schemes.pmay.eligibilityValue")}</p>
                      <p><strong>{t("schemes.page.schemes.pmay.benefits")}</strong> {t("schemes.page.schemes.pmay.benefitsValue")}</p>
                      <p><strong>{t("schemes.page.schemes.pmay.application")}</strong> {t("schemes.page.schemes.pmay.applicationValue")}</p>
                      <p><strong>{t("schemes.page.schemes.pmay.moreInfo")}</strong> <a href="#">{t("schemes.page.schemes.pmay.moreInfoLink")}</a></p>
                    </div>
                  </div>
                </div>
                <div className="scheme-card-item">
                  <div className="scheme-card">
                    <h5 className="scheme-title">{t("schemes.page.schemes.swachhBharat.title")}</h5>
                    <p className="scheme-description">{t("schemes.page.schemes.swachhBharat.description")}</p>
                    <div className="scheme-details">
                      <p><strong>{t("schemes.page.schemes.swachhBharat.eligibility")}</strong> {t("schemes.page.schemes.swachhBharat.eligibilityValue")}</p>
                      <p><strong>{t("schemes.page.schemes.swachhBharat.benefits")}</strong> {t("schemes.page.schemes.swachhBharat.benefitsValue")}</p>
                      <p><strong>{t("schemes.page.schemes.swachhBharat.application")}</strong> {t("schemes.page.schemes.swachhBharat.applicationValue")}</p>
                      <p><strong>{t("schemes.page.schemes.swachhBharat.moreInfo")}</strong> <a href="#">{t("schemes.page.schemes.swachhBharat.moreInfoLink")}</a></p>
                    </div>
                  </div>
                </div>
                <div className="scheme-card-item">
                  <div className="scheme-card">
                    <h5 className="scheme-title">{t("schemes.page.schemes.mgnrega.title")}</h5>
                    <p className="scheme-description">{t("schemes.page.schemes.mgnrega.description")}</p>
                    <div className="scheme-details">
                      <p><strong>{t("schemes.page.schemes.mgnrega.eligibility")}</strong> {t("schemes.page.schemes.mgnrega.eligibilityValue")}</p>
                      <p><strong>{t("schemes.page.schemes.mgnrega.benefits")}</strong> {t("schemes.page.schemes.mgnrega.benefitsValue")}</p>
                      <p><strong>{t("schemes.page.schemes.mgnrega.application")}</strong> {t("schemes.page.schemes.mgnrega.applicationValue")}</p>
                      <p><strong>{t("schemes.page.schemes.mgnrega.moreInfo")}</strong> <a href="#">{t("schemes.page.schemes.mgnrega.moreInfoLink")}</a></p>
                    </div>
                  </div>
                </div>
                <div className="scheme-card-item">
                  <div className="scheme-card">
                    <h5 className="scheme-title">{t("schemes.page.schemes.pmjdy.title")}</h5>
                    <p className="scheme-description">{t("schemes.page.schemes.pmjdy.description")}</p>
                    <div className="scheme-details">
                      <p><strong>{t("schemes.page.schemes.pmjdy.eligibility")}</strong> {t("schemes.page.schemes.pmjdy.eligibilityValue")}</p>
                      <p><strong>{t("schemes.page.schemes.pmjdy.benefits")}</strong> {t("schemes.page.schemes.pmjdy.benefitsValue")}</p>
                      <p><strong>{t("schemes.page.schemes.pmjdy.application")}</strong> {t("schemes.page.schemes.pmjdy.applicationValue")}</p>
                      <p><strong>{t("schemes.page.schemes.pmjdy.moreInfo")}</strong> <a href="#">{t("schemes.page.schemes.pmjdy.moreInfoLink")}</a></p>
                    </div>
                  </div>
                </div>
                <div className="scheme-card-item">
                  <div className="scheme-card">
                    <h5 className="scheme-title">{t("schemes.page.schemes.ayushman.title")}</h5>
                    <p className="scheme-description">{t("schemes.page.schemes.ayushman.description")}</p>
                    <div className="scheme-details">
                      <p><strong>{t("schemes.page.schemes.ayushman.eligibility")}</strong> {t("schemes.page.schemes.ayushman.eligibilityValue")}</p>
                      <p><strong>{t("schemes.page.schemes.ayushman.benefits")}</strong> {t("schemes.page.schemes.ayushman.benefitsValue")}</p>
                      <p><strong>{t("schemes.page.schemes.ayushman.application")}</strong> {t("schemes.page.schemes.ayushman.applicationValue")}</p>
                      <p><strong>{t("schemes.page.schemes.ayushman.moreInfo")}</strong> <a href="#">{t("schemes.page.schemes.ayushman.moreInfoLink")}</a></p>
                    </div>
                  </div>
                </div>
                <div className="scheme-card-item">
                  <div className="scheme-card">
                    <h5 className="scheme-title">{t("schemes.page.schemes.pmKisan.title")}</h5>
                    <p className="scheme-description">{t("schemes.page.schemes.pmKisan.description")}</p>
                    <div className="scheme-details">
                      <p><strong>{t("schemes.page.schemes.pmKisan.eligibility")}</strong> {t("schemes.page.schemes.pmKisan.eligibilityValue")}</p>
                      <p><strong>{t("schemes.page.schemes.pmKisan.benefits")}</strong> {t("schemes.page.schemes.pmKisan.benefitsValue")}</p>
                      <p><strong>{t("schemes.page.schemes.pmKisan.application")}</strong> {t("schemes.page.schemes.pmKisan.applicationValue")}</p>
                      <p><strong>{t("schemes.page.schemes.pmKisan.moreInfo")}</strong> <a href="#">{t("schemes.page.schemes.pmKisan.moreInfoLink")}</a></p>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Progress Photographs Section */}
      <section className="progress-photos-section py-5 bg-light">
        <div className="container">
          <h3 className="section-title text-center mb-5">{schemesData?.progressPhotosTitle || t("schemes.page.progressPhotosTitle")}</h3>
          <div id="progressCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="3000">
            <div className="carousel-inner">
              {schemesData?.progressPhotos && schemesData.progressPhotos.length > 0 ? (
                schemesData.progressPhotos.map((photo, index) => (
                  <div key={index} className={`carousel-item ${index === 0 ? 'active' : ''}`}>
                    <img src={`http://localhost:54112${photo.image}`} className="d-block w-100" alt={photo.title} style={{height: '400px', objectFit: 'cover'}} />
                    <div className="carousel-caption d-none d-md-block">
                      <h5>{photo.title}</h5>
                      <p>{photo.description}</p>
                    </div>
                  </div>
                ))
              ) : (
                <>
                  <div className="carousel-item active">
                    <img src="/assets/images/scheme-road.jpeg" className="d-block w-100" alt={t("schemes.page.progressPhotos.roadConstruction.title")} style={{height: '400px', objectFit: 'cover'}} />
                    <div className="carousel-caption d-none d-md-block">
                      <h5>{t("schemes.page.progressPhotos.roadConstruction.title")}</h5>
                      <p>{t("schemes.page.progressPhotos.roadConstruction.description")}</p>
                    </div>
                  </div>
                  <div className="carousel-item">
                    <img src="/assets/images/scheme-pipe-line.png" className="d-block w-100" alt={t("schemes.page.progressPhotos.waterPipeline.title")} style={{height: '400px', objectFit: 'cover'}} />
                    <div className="carousel-caption d-none d-md-block">
                      <h5>{t("schemes.page.progressPhotos.waterPipeline.title")}</h5>
                      <p>{t("schemes.page.progressPhotos.waterPipeline.description")}</p>
                    </div>
                  </div>
                  <div className="carousel-item">
                    <img src="/assets/images/scheme-hall.png" className="d-block w-100" alt={t("schemes.page.progressPhotos.communityHall.title")} style={{height: '400px', objectFit: 'cover'}} />
                    <div className="carousel-caption d-none d-md-block">
                      <h5>{t("schemes.page.progressPhotos.communityHall.title")}</h5>
                      <p>{t("schemes.page.progressPhotos.communityHall.description")}</p>
                    </div>
                  </div>
                  <div className="carousel-item">
                    <img src="/assets/images/scheme-solar-light.png" className="d-block w-100" alt={t("schemes.page.progressPhotos.solarLights.title")} style={{height: '400px', objectFit: 'cover'}} />
                    <div className="carousel-caption d-none d-md-block">
                      <h5>{t("schemes.page.progressPhotos.solarLights.title")}</h5>
                      <p>{t("schemes.page.progressPhotos.solarLights.description")}</p>
                    </div>
                  </div>
                  <div className="carousel-item">
                    <img src="/assets/images/scheme-aganwadi.png" className="d-block w-100" alt={t("schemes.page.progressPhotos.anganwadi.title")} style={{height: '400px', objectFit: 'cover'}} />
                    <div className="carousel-caption d-none d-md-block">
                      <h5>{t("schemes.page.progressPhotos.anganwadi.title")}</h5>
                      <p>{t("schemes.page.progressPhotos.anganwadi.description")}</p>
                    </div>
                  </div>
                  <div className="carousel-item">
                    <img src="/assets/images/scheme-drainage-sys.jpeg" className="d-block w-100" alt={t("schemes.page.progressPhotos.drainage.title")} style={{height: '400px', objectFit: 'cover'}} />
                    <div className="carousel-caption d-none d-md-block">
                      <h5>{t("schemes.page.progressPhotos.drainage.title")}</h5>
                      <p>{t("schemes.page.progressPhotos.drainage.description")}</p>
                    </div>
                  </div>
                </>
              )}
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#progressCarousel" data-bs-slide="prev">
              <span className="carousel-control-prev-icon"></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#progressCarousel" data-bs-slide="next">
              <span className="carousel-control-next-icon"></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Schemes;