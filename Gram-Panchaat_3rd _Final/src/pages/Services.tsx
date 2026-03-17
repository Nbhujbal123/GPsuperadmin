// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { useTranslation } from "react-i18next";
import '../styles/global.css';
import Header from '../components/common/Header.tsx';
import Navbar from '../components/Navbar/Navbar.tsx';
import Hero from '../components/common/Hero.tsx';
import Footer from '../components/Footer/Footer.tsx';
import home1 from '../assets/images/home1.jpeg';
import home2 from '../assets/images/home2.jpeg';
import home3 from '../assets/images/home3.jpeg';
import image from '../assets/images/image.png';
import heroImg from '../assets/images/hero-sections-img.png';
import serviceGalWater from '../assets/images/service-gal-water.jpeg';
import serviceGalHealth from '../assets/images/service-gal-health.jpeg';
import serviceGalEducation from '../assets/images/service-gal-education.jpeg';
import serviceGalInfra from '../assets/images/service-gal-infra.jpeg';
import serviceGalWomen from '../assets/images/service-gal-women.jpeg';
import serviceGalFinance from '../assets/images/service-gal-finance.jpeg';
import serviceGalAgri from '../assets/images/service-gal-agri.png';
import serviceGalSocial from '../assets/images/service-gal-social-welfare.jpeg';
import serviceGalEnv from '../assets/images/service-gal-Social Welfare.jpeg';

const Services = () => {
  const { t } = useTranslation();
  const [servicesData, setServicesData] = useState(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch('http://localhost:54112/api/services');
        if (response.ok) {
          const data = await response.json();
          setServicesData(data);
        }
      } catch (error) {
        console.error('Error fetching services data:', error);
      }
    };
    fetchServices();
  }, []);
  return (
    <div>
      <Header />
      <Navbar />
      <style>{`
        .hero-services {
          background: linear-gradient(to right, var(--primary), var(--accent)), url(${heroImg}) no-repeat center center / cover;
          color: white;
          padding: 60px 0;
          text-align: center;
        }
        .hero-services h1 {
          font-size: 3rem;
          margin-bottom: 10px;
        }
        .hero-services p {
          font-size: 1.2rem;
        }
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 30px;
        }
        .service-card-item {
          display: flex;
        }
        .service-card {
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
          transition: transform 0.3s, box-shadow 0.3s;
          border: 1px solid #e9ecef;
        }
        .service-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.15);
        }
        .service-title {
          color: var(--primary);
          font-weight: 600;
          margin-bottom: 15px;
          font-size: 1.25rem;
        }
        .service-description {
          color: #555;
          line-height: 1.6;
          margin: 0;
        }
        .service-details p {
          font-size: 0.9rem;
          margin-bottom: 5px;
          color: #666;
        }
        .service-details a {
          color: var(--primary);
          text-decoration: none;
        }
        .service-details a:hover {
          text-decoration: underline;
        }
        .gallery-section {
          background: #f8f9fa;
        }
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
        }
        .gallery-item {
          position: relative;
          overflow: hidden;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
          transition: transform 0.3s;
        }
        .gallery-item:hover {
          transform: scale(1.05);
        }
        .gallery-item img {
          width: 100%;
          height: 200px;
          object-fit: cover;
          display: block;
        }
        .gallery-caption {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: rgba(0,0,0,0.7);
          color: white;
          padding: 15px;
          transform: translateY(100%);
          transition: transform 0.3s;
        }
        .gallery-item:hover .gallery-caption {
          transform: translateY(0);
        }
        .gallery-caption h6 {
          margin-bottom: 5px;
          font-weight: 600;
        }
        .gallery-caption p {
          margin: 0;
          font-size: 0.9rem;
        }
        @media (max-width: 768px) {
          .hero-services h1 {
            font-size: 2rem;
          }
          .services-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          .gallery-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
      <section className="hero-services">
        <div className="container">
          <h1>{servicesData?.heroTitle || t("services.page.heroTitle")}</h1>
          <p>{servicesData?.heroSubtitle || t("services.page.heroSubtitle")}</p>
        </div>
      </section>
      {/* Hero Section with Carousel Cards */}
      <section className="hero-section py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-4">{servicesData?.sectionTitle || t("services.page.sectionTitle")}</h2>
          <div id="servicesCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="3000">
            <div className="carousel-inner">
              {servicesData?.serviceCards && servicesData.serviceCards.length > 0 ? (
                servicesData.serviceCards.reduce((acc, card, index) => {
                  if (index % 4 === 0) {
                    acc.push([card]);
                  } else {
                    acc[acc.length - 1].push(card);
                  }
                  return acc;
                }, []).map((chunk, chunkIndex) => (
                  <div key={chunkIndex} className={`carousel-item ${chunkIndex === 0 ? 'active' : ''}`}>
                    <div className="row g-4">
                      {chunk.map((card, cardIndex) => (
                        <div key={cardIndex} className="col-md-3">
                          <div className="card service-card p-3 text-center h-100">
                            <h6>{card.title}</h6>
                            <p>{card.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                <div className="carousel-item active">
                  <div className="row g-4">
                    <div className="col-md-3">
                      <div className="card service-card p-3 text-center h-100">
                        <h6>{t("home.services.cards.roadDevelopment.title")}</h6>
                        <p>{t("home.services.cards.roadDevelopment.description")}</p>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card service-card p-3 text-center h-100">
                        <h6>{t("home.services.cards.waterSupply.title")}</h6>
                        <p>{t("home.services.cards.waterSupply.description")}</p>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card service-card p-3 text-center h-100">
                        <h6>{t("home.services.cards.sanitation.title")}</h6>
                        <p>{t("home.services.cards.sanitation.description")}</p>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card service-card p-3 text-center h-100">
                        <h6>{t("home.services.cards.certificates.title")}</h6>
                        <p>{t("home.services.cards.certificates.description")}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#servicesCarousel" data-bs-slide="prev">
              <span className="carousel-control-prev-icon"></span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#servicesCarousel" data-bs-slide="next">
              <span className="carousel-control-next-icon"></span>
            </button>
          </div>
        </div>
      </section>

      {/* Services Details Section */}
      <section className="services-section py-5 bg-light">
        <div className="container">
          <h3 className="section-title text-center mb-5">{servicesData?.descriptionTitle || t("services.page.descriptionTitle")}</h3>
          <div className="services-grid">
            {servicesData?.serviceDetails && servicesData.serviceDetails.length > 0 ? (
              servicesData.serviceDetails.map((detail, index) => (
                <div key={index} className="service-card-item">
                  <div className="service-card p-4 h-100">
                    <h5 className="service-title">{detail.title}</h5>
                    <p className="service-description">{detail.description}</p>
                    <div className="service-details mt-3">
                      <p><strong>Processing Time</strong> {detail.processingTime}</p>
                      <p><strong>Fees</strong> {detail.fees}</p>
                      <p><strong>Procedure</strong> {detail.procedure}</p>
                      <p><strong>Forms</strong> <a href="#">{detail.forms}</a></p>
                      <p><strong>Online</strong> <a href="#">{detail.online}</a></p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <>
                <div className="service-card-item">
                  <div className="service-card p-4 h-100">
                    <h5 className="service-title">{t("services.page.waterSanitation.title")}</h5>
                    <p className="service-description">{t("services.page.waterSanitation.description")}</p>
                    <div className="service-details mt-3">
                      <p><strong>{t("services.page.waterSanitation.processingTime")}</strong> {t("services.page.waterSanitation.processingTimeValue")}</p>
                      <p><strong>{t("services.page.waterSanitation.fees")}</strong> {t("services.page.waterSanitation.feesValue")}</p>
                      <p><strong>{t("services.page.waterSanitation.procedure")}</strong> {t("services.page.waterSanitation.procedureValue")}</p>
                      <p><strong>{t("services.page.waterSanitation.forms")}</strong> <a href="#">{t("services.page.waterSanitation.formsLink")}</a></p>
                      <p><strong>{t("services.page.waterSanitation.online")}</strong> <a href="#">{t("services.page.waterSanitation.onlineLink")}</a></p>
                    </div>
                  </div>
                </div>
                <div className="service-card-item">
                  <div className="service-card p-4 h-100">
                    <h5 className="service-title">{t("services.page.healthMedical.title")}</h5>
                    <p className="service-description">{t("services.page.healthMedical.description")}</p>
                    <div className="service-details mt-3">
                      <p><strong>{t("services.page.healthMedical.processingTime")}</strong> {t("services.page.healthMedical.processingTimeValue")}</p>
                      <p><strong>{t("services.page.healthMedical.fees")}</strong> {t("services.page.healthMedical.feesValue")}</p>
                      <p><strong>{t("services.page.healthMedical.procedure")}</strong> {t("services.page.healthMedical.procedureValue")}</p>
                      <p><strong>{t("services.page.healthMedical.forms")}</strong> {t("services.page.healthMedical.formsValue")}</p>
                      <p><strong>{t("services.page.healthMedical.online")}</strong> {t("services.page.healthMedical.onlineValue")}</p>
                    </div>
                  </div>
                </div>
                <div className="service-card-item">
                  <div className="service-card p-4 h-100">
                    <h5 className="service-title">{t("services.page.educationLiteracy.title")}</h5>
                    <p className="service-description">{t("services.page.educationLiteracy.description")}</p>
                    <div className="service-details mt-3">
                      <p><strong>{t("services.page.educationLiteracy.processingTime")}</strong> {t("services.page.educationLiteracy.processingTimeValue")}</p>
                      <p><strong>{t("services.page.educationLiteracy.fees")}</strong> {t("services.page.educationLiteracy.feesValue")}</p>
                      <p><strong>{t("services.page.educationLiteracy.procedure")}</strong> {t("services.page.educationLiteracy.procedureValue")}</p>
                      <p><strong>{t("services.page.educationLiteracy.forms")}</strong> <a href="#">{t("services.page.educationLiteracy.formsLink")}</a></p>
                      <p><strong>{t("services.page.educationLiteracy.online")}</strong> <a href="#">{t("services.page.educationLiteracy.onlineLink")}</a></p>
                    </div>
                  </div>
                </div>
                <div className="service-card-item">
                  <div className="service-card p-4 h-100">
                    <h5 className="service-title">{t("services.page.infrastructureDevelopment.title")}</h5>
                    <p className="service-description">{t("services.page.infrastructureDevelopment.description")}</p>
                    <div className="service-details mt-3">
                      <p><strong>{t("services.page.infrastructureDevelopment.processingTime")}</strong> {t("services.page.infrastructureDevelopment.processingTimeValue")}</p>
                      <p><strong>{t("services.page.infrastructureDevelopment.fees")}</strong> {t("services.page.infrastructureDevelopment.feesValue")}</p>
                      <p><strong>{t("services.page.infrastructureDevelopment.procedure")}</strong> {t("services.page.infrastructureDevelopment.procedureValue")}</p>
                      <p><strong>{t("services.page.infrastructureDevelopment.forms")}</strong> <a href="#">{t("services.page.infrastructureDevelopment.formsLink")}</a></p>
                      <p><strong>{t("services.page.infrastructureDevelopment.online")}</strong> <a href="#">{t("services.page.infrastructureDevelopment.onlineLink")}</a></p>
                    </div>
                  </div>
                </div>
                <div className="service-card-item">
                  <div className="service-card p-4 h-100">
                    <h5 className="service-title">{t("services.page.womenChildWelfare.title")}</h5>
                    <p className="service-description">{t("services.page.womenChildWelfare.description")}</p>
                    <div className="service-details mt-3">
                      <p><strong>{t("services.page.womenChildWelfare.processingTime")}</strong> {t("services.page.womenChildWelfare.processingTimeValue")}</p>
                      <p><strong>{t("services.page.womenChildWelfare.fees")}</strong> {t("services.page.womenChildWelfare.feesValue")}</p>
                      <p><strong>{t("services.page.womenChildWelfare.procedure")}</strong> {t("services.page.womenChildWelfare.procedureValue")}</p>
                      <p><strong>{t("services.page.womenChildWelfare.forms")}</strong> <a href="#">{t("services.page.womenChildWelfare.formsLink")}</a></p>
                      <p><strong>{t("services.page.womenChildWelfare.online")}</strong> <a href="#">{t("services.page.womenChildWelfare.onlineLink")}</a></p>
                    </div>
                  </div>
                </div>
                <div className="service-card-item">
                  <div className="service-card p-4 h-100">
                    <h5 className="service-title">{t("services.page.financePlanning.title")}</h5>
                    <p className="service-description">{t("services.page.financePlanning.description")}</p>
                    <div className="service-details mt-3">
                      <p><strong>{t("services.page.financePlanning.processingTime")}</strong> {t("services.page.financePlanning.processingTimeValue")}</p>
                      <p><strong>{t("services.page.financePlanning.fees")}</strong> {t("services.page.financePlanning.feesValue")}</p>
                      <p><strong>{t("services.page.financePlanning.procedure")}</strong> {t("services.page.financePlanning.procedureValue")}</p>
                      <p><strong>{t("services.page.financePlanning.forms")}</strong> <a href="#">{t("services.page.financePlanning.formsLink")}</a></p>
                      <p><strong>{t("services.page.financePlanning.online")}</strong> <a href="#">{t("services.page.financePlanning.onlineLink")}</a></p>
                    </div>
                  </div>
                </div>
                <div className="service-card-item">
                  <div className="service-card p-4 h-100">
                    <h5 className="service-title">{t("services.page.agricultureLivelihood.title")}</h5>
                    <p className="service-description">{t("services.page.agricultureLivelihood.description")}</p>
                    <div className="service-details mt-3">
                      <p><strong>{t("services.page.agricultureLivelihood.processingTime")}</strong> {t("services.page.agricultureLivelihood.processingTimeValue")}</p>
                      <p><strong>{t("services.page.agricultureLivelihood.fees")}</strong> {t("services.page.agricultureLivelihood.feesValue")}</p>
                      <p><strong>{t("services.page.agricultureLivelihood.procedure")}</strong> {t("services.page.agricultureLivelihood.procedureValue")}</p>
                      <p><strong>{t("services.page.agricultureLivelihood.forms")}</strong> <a href="#">{t("services.page.agricultureLivelihood.formsLink")}</a></p>
                      <p><strong>{t("services.page.agricultureLivelihood.online")}</strong> <a href="#">{t("services.page.agricultureLivelihood.onlineLink")}</a></p>
                    </div>
                  </div>
                </div>
                <div className="service-card-item">
                  <div className="service-card p-4 h-100">
                    <h5 className="service-title">{t("services.page.socialWelfareCommunity.title")}</h5>
                    <p className="service-description">{t("services.page.socialWelfareCommunity.description")}</p>
                    <div className="service-details mt-3">
                      <p><strong>{t("services.page.socialWelfareCommunity.processingTime")}</strong> {t("services.page.socialWelfareCommunity.processingTimeValue")}</p>
                      <p><strong>{t("services.page.socialWelfareCommunity.fees")}</strong> {t("services.page.socialWelfareCommunity.feesValue")}</p>
                      <p><strong>{t("services.page.socialWelfareCommunity.procedure")}</strong> {t("services.page.socialWelfareCommunity.procedureValue")}</p>
                      <p><strong>{t("services.page.socialWelfareCommunity.forms")}</strong> {t("services.page.socialWelfareCommunity.formsValue")}</p>
                      <p><strong>{t("services.page.socialWelfareCommunity.online")}</strong> {t("services.page.socialWelfareCommunity.onlineValue")}</p>
                    </div>
                  </div>
                </div>
                <div className="service-card-item">
                  <div className="service-card p-4 h-100">
                    <h5 className="service-title">{t("services.page.environmentalProtection.title")}</h5>
                    <p className="service-description">{t("services.page.environmentalProtection.description")}</p>
                    <div className="service-details mt-3">
                      <p><strong>{t("services.page.environmentalProtection.processingTime")}</strong> {t("services.page.environmentalProtection.processingTimeValue")}</p>
                      <p><strong>{t("services.page.environmentalProtection.fees")}</strong> {t("services.page.environmentalProtection.feesValue")}</p>
                      <p><strong>{t("services.page.environmentalProtection.procedure")}</strong> {t("services.page.environmentalProtection.procedureValue")}</p>
                      <p><strong>{t("services.page.environmentalProtection.forms")}</strong> {t("services.page.environmentalProtection.formsValue")}</p>
                      <p><strong>{t("services.page.environmentalProtection.online")}</strong> {t("services.page.environmentalProtection.onlineValue")}</p>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Services Gallery Section */}
      <section className="gallery-section py-5">
        <div className="container">
          <h3 className="section-title text-center mb-5">{servicesData?.galleryTitle || t("services.page.galleryTitle")}</h3>
          <div className="gallery-grid">
            {servicesData?.galleryItems && servicesData.galleryItems.length > 0 ? (
              servicesData.galleryItems.map((item, index) => (
                <div key={index} className="gallery-item">
                  <img src={`http://localhost:54112${item.image}`} alt={item.title} className="img-fluid" />
                  <div className="gallery-caption">
                    <h6>{item.title}</h6>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))
            ) : (
              <>
                <div className="gallery-item">
                  <img src={serviceGalWater} alt={t("services.page.gallery.waterSanitation.title")} className="img-fluid" />
                  <div className="gallery-caption">
                    <h6>{t("services.page.gallery.waterSanitation.title")}</h6>
                    <p>{t("services.page.gallery.waterSanitation.description")}</p>
                  </div>
                </div>
                <div className="gallery-item">
                  <img src={serviceGalHealth} alt={t("services.page.gallery.healthMedical.title")} className="img-fluid" />
                  <div className="gallery-caption">
                    <h6>{t("services.page.gallery.healthMedical.title")}</h6>
                    <p>{t("services.page.gallery.healthMedical.description")}</p>
                  </div>
                </div>
                <div className="gallery-item">
                  <img src={serviceGalEducation} alt={t("services.page.gallery.educationLiteracy.title")} className="img-fluid" />
                  <div className="gallery-caption">
                    <h6>{t("services.page.gallery.educationLiteracy.title")}</h6>
                    <p>{t("services.page.gallery.educationLiteracy.description")}</p>
                  </div>
                </div>
                <div className="gallery-item">
                  <img src={serviceGalInfra} alt={t("services.page.gallery.infrastructureDevelopment.title")} className="img-fluid" />
                  <div className="gallery-caption">
                    <h6>{t("services.page.gallery.infrastructureDevelopment.title")}</h6>
                    <p>{t("services.page.gallery.infrastructureDevelopment.description")}</p>
                  </div>
                </div>
                <div className="gallery-item">
                  <img src={serviceGalWomen} alt={t("services.page.gallery.womenChildWelfare.title")} className="img-fluid" />
                  <div className="gallery-caption">
                    <h6>{t("services.page.gallery.womenChildWelfare.title")}</h6>
                    <p>{t("services.page.gallery.womenChildWelfare.description")}</p>
                  </div>
                </div>
                <div className="gallery-item">
                  <img src={serviceGalFinance} alt={t("services.page.gallery.financePlanning.title")} className="img-fluid" />
                  <div className="gallery-caption">
                    <h6>{t("services.page.gallery.financePlanning.title")}</h6>
                    <p>{t("services.page.gallery.financePlanning.description")}</p>
                  </div>
                </div>
                <div className="gallery-item">
                  <img src={serviceGalAgri} alt={t("services.page.gallery.agricultureLivelihood.title")} className="img-fluid" />
                  <div className="gallery-caption">
                    <h6>{t("services.page.gallery.agricultureLivelihood.title")}</h6>
                    <p>{t("services.page.gallery.agricultureLivelihood.description")}</p>
                  </div>
                </div>
                <div className="gallery-item">
                  <img src={serviceGalSocial} alt={t("services.page.gallery.socialWelfareCommunity.title")} className="img-fluid" />
                  <div className="gallery-caption">
                    <h6>{t("services.page.gallery.socialWelfareCommunity.title")}</h6>
                    <p>{t("services.page.gallery.socialWelfareCommunity.description")}</p>
                  </div>
                </div>
                <div className="gallery-item">
                  <img src={serviceGalEnv} alt={t("services.page.gallery.environmentalProtection.title")} className="img-fluid" />
                  <div className="gallery-caption">
                    <h6>{t("services.page.gallery.environmentalProtection.title")}</h6>
                    <p>{t("services.page.gallery.environmentalProtection.description")}</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Services;