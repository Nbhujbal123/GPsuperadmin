// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { useTranslation } from "react-i18next";
import '../styles/global.css';
import Header from '../components/common/Header.tsx';
import Navbar from '../components/Navbar/Navbar.tsx';
import Footer from '../components/Footer/Footer.tsx';
import heroImg from '../assets/images/hero-sections-img.png';

const Notices = () => {
  const { t, i18n } = useTranslation();
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:54112/api/notices')
      .then(res => res.json())
      .then(data => {
        setNotices(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <Header />
      <Navbar />
      <style>{`
        .hero-notices {
          background: linear-gradient(to right, var(--primary), var(--accent)), url(${heroImg}) no-repeat center center / cover;
          color: white;
          padding: 60px 0;
          text-align: center;
        }
        .hero-notices h1 {
          font-size: 3rem;
          margin-bottom: 10px;
        }
        .hero-notices p {
          font-size: 1.2rem;
        }
        .notices-section {
          padding: 60px 0;
          background: #f8f9fa;
        }
        .notices-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .notice-card {
          background: white;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          padding: 20px;
          transition: transform 0.3s;
        }
        .notice-card:hover {
          transform: translateY(-5px);
        }
        .notice-date {
          color: var(--primary);
          font-weight: 600;
          font-size: 0.9rem;
          margin-bottom: 10px;
        }
        .notice-title {
          color: var(--primary);
          font-size: 1.25rem;
          margin-bottom: 10px;
          font-weight: 600;
        }
        .notice-description {
          color: #666;
          line-height: 1.6;
          margin-bottom: 15px;
          overflow-wrap: break-word;
        }
        .notice-pdf {
          display: inline-block;
          color: var(--primary);
          text-decoration: none;
          font-weight: 500;
        }
        .notice-pdf:hover {
          text-decoration: underline;
        }
        @media (max-width: 768px) {
          .hero-notices h1 {
            font-size: 2rem;
          }
          .notice-card {
            padding: 15px;
          }
          .notice-title {
            font-size: 1.1rem;
          }
          .notice-description {
            font-size: 0.9rem;
          }
        }
      `}</style>
      <section className="hero-notices">
        <div className="container">
          <h1>{t("notices.page.heroTitle")}</h1>
          <p>{t("notices.page.heroSubtitle")}</p>
        </div>
      </section>

      <section className="notices-section">
        <div className="container">
          <h3 className="section-title text-center mb-5">{t("notices.page.sectionTitle")}</h3>
          <div className="notices-list">
            {loading ? (
              <p>Loading notices...</p>
            ) : notices.length === 0 ? (
              <p>{t("notices.noNotices")}</p>
            ) : (
              notices.map((notice) => (
                <div key={notice._id} className="notice-card">
                  <div className="notice-date">{new Date(notice.date).toLocaleDateString(i18n.language === 'mr' ? 'mr' : 'en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
                  <h5 className="notice-title">{notice.title}</h5>
                  <p className="notice-description">{notice.description}</p>
                  {notice.pdf && <a href={`http://localhost:54112${notice.pdf}`} className="notice-pdf" target="_blank" rel="noopener noreferrer">{t("notices.page.downloadPdf")}</a>}
                </div>
              ))
            )}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Notices;