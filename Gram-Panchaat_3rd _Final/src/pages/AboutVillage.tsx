// @ts-nocheck
import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import '../styles/global.css';
import Header from '../components/common/Header.tsx';
import Navbar from '../components/Navbar/Navbar.tsx';
import Footer from '../components/Footer/Footer.tsx';
import aboutImg from '../assets/images/about-us.webp';
import heroImg from '../assets/images/hero-sections-img.png';
import sarpanchImg from '../assets/images/about-sarpanch.jpeg';
import deputyImg from '../assets/images/about-deupy-sar.png';
import gramSevakImg from '../assets/images/about-gram-sevak.png';
import adminImg from '../assets/images/About-administrative.png';
import ward1Img from '../assets/images/Ward-1.png';
import ward2Img from '../assets/images/ward-2.jpeg';
import ward3Img from '../assets/images/ward-3.png';
import ward4Img from '../assets/images/ward-4.jpeg';
import ward5Img from '../assets/images/ward-5.png';
// eslint-disable-next-line no-unused-vars
import logo1 from '../assets/images/logo1.jpeg';
// eslint-disable-next-line no-unused-vars
import logo2 from '../assets/images/logo2.jpeg';
// eslint-disable-next-line no-unused-vars
import logo3 from '../assets/images/logo3.jpeg';
// eslint-disable-next-line no-unused-vars
import logo5 from '../assets/images/logo5.jpeg';

const AboutVillage = () => {
  const { t } = useTranslation();
  const [villageStats, setVillageStats] = useState({
    population: 0,
    households: 0,
    area: 0,
    literacy: 0
  });
  const [officeBearers, setOfficeBearers] = useState([]);
  const [wardMembers, setWardMembers] = useState([]);
  const [adminStructure, setAdminStructure] = useState([]);
  const [infrastructure, setInfrastructure] = useState([]);
  const [meetings, setMeetings] = useState([]);

  const sectionRef = useRef();

  useEffect(() => {
    const fetchAboutData = async () => {
      try {
        const [statsRes, bearersRes, membersRes, structureRes, infraRes, meetingsRes] = await Promise.all([
          fetch('/api/village-stats'),
          fetch('/api/office-bearers'),
          fetch('/api/ward-members'),
          fetch('/api/admin-structure'),
          fetch('/api/infrastructure'),
          fetch('/api/meetings')
        ]);

        if (statsRes.ok) {
          const stats = await statsRes.json();
          setVillageStats(stats);
        }
        if (bearersRes.ok) {
          const bearers = await bearersRes.json();
          setOfficeBearers(bearers.bearers || []);
        }
        if (membersRes.ok) {
          const members = await membersRes.json();
          setWardMembers(members.members || []);
        }
        if (structureRes.ok) {
          const structure = await structureRes.json();
          setAdminStructure(structure.structures || []);
        }
        if (infraRes.ok) {
          const infra = await infraRes.json();
          setInfrastructure(infra.facilities || []);
        }
        if (meetingsRes.ok) {
          const meetings = await meetingsRes.json();
          setMeetings(meetings);
        }
      } catch (error) {
        console.error('Error fetching about data:', error);
      }
    };

    fetchAboutData();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const cards = entry.target.querySelectorAll('.admin-card');
          cards.forEach((card, index) => {
            setTimeout(() => {
              card.classList.add('visible');
            }, index * 200);
          });
          observer.unobserve(entry.target);
        }
      });
    });
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <Header />
      <Navbar />
      <style>{`
        .hero-about {
          background: linear-gradient(to right, var(--primary), var(--accent)), url(${heroImg}) no-repeat center center / cover;
          color: white;
          padding: 60px 0;
          text-align: center;
        }
        .hero-about h1 {
          font-size: 3rem;
          margin-bottom: 10px;
        }
        .hero-about p {
          font-size: 1.2rem;
        }
        .history-section {
          background: var(--secondary);
          padding: 60px 0;
        }
        .stats-section {
          background: white;
          padding: 60px 0;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
        }
        .stat-card {
          text-align: center;
          padding: 30px;
          background: #f8f9fa;
          border-radius: 8px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          transition: all 0.3s;
          overflow: hidden; /* Prevent text overflow */
        }
        .stat-card:hover {
          background: var(--primary);
          color: white;
          transform: translateY(-5px);
        }
        .stat-card h3 {
          font-size: 2.5rem;
          margin-bottom: 10px;
          font-weight: bold;
          word-wrap: break-word; /* Ensure long numbers wrap */
        }
        .ward-section {
          background: #e9ecef;
          padding: 60px 0;
        }
        .ward-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
        }
        .ward-card {
          text-align: center;
          padding: 30px;
          background: white;
          border-radius: 8px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          transition: transform 0.3s;
        }
        .ward-card:hover {
          transform: translateY(-5px);
        }
        .map-section {
          background: var(--secondary);
          padding: 60px 0;
          text-align: center;
        }
        .map-link {
          display: inline-block;
          padding: 15px 30px;
          background: var(--primary);
          color: white;
          text-decoration: none;
          border-radius: 5px;
          font-size: 1.1rem;
          transition: background 0.3s;
        }
        .map-link:hover {
          background: var(--accent);
        }
        .map-iframe {
          width: 100%;
          height: 450px;
          border: 0;
        }
        .office-section {
          background: white;
          padding: 60px 0;
        }
        .office-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
        }
        .office-card {
          text-align: center;
          padding: 30px;
          background: #f8f9fa;
          border-radius: 8px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          border-top: 5px solid var(--accent);
          transition: transform 0.3s;
        }
        .office-card:hover {
          transform: translateY(-5px);
        }
        .profile-img {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          object-fit: cover;
          margin: 0 auto 10px;
          display: block;
        }
        .ward-members-section {
          background: #f8f9fa;
          padding: 60px 0;
        }
        .ward-members-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 30px;
        }
        .ward-member-card {
          text-align: center;
          padding: 20px;
          background: #f8f9fa;
          border-radius: 8px;
          transition: transform 0.3s;
        }
        .ward-member-card:hover {
          transform: translateY(-5px);
        }
        .ward-member-img {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          overflow: hidden;
          margin: 0 auto 15px;
          background: #f8f9fa;
          border: 2px solid #e9ecef;
        }
        .ward-member-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .ward-member-card h5 {
          color: var(--primary);
          margin-bottom: 10px;
          font-size: 1.1rem;
          font-weight: 600;
        }
        .ward-member-name {
          font-weight: 600;
          color: #333;
          margin-bottom: 5px;
        }
        .ward-member-contact,
        .ward-member-email {
          font-size: 0.9rem;
          color: #666;
          margin-bottom: 5px;
        }
        .admin-section {
          background: #e9ecef;
          padding: 60px 0;
        }
        .admin-section h2 {
          position: relative;
          text-align: center;
          margin-bottom: 40px;
        }
        .admin-section h2::after {
          content: '';
          display: block;
          width: 100px;
          height: 3px;
          background: var(--accent);
          margin: 10px auto 0;
        }
        .admin-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
        }
        .admin-card {
          background: white;
          border-left: 5px solid var(--primary);
          border-radius: 8px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          padding: 20px;
          transition: all 0.3s;
          opacity: 0;
          transform: translateY(40px);
        }
        .admin-card.visible {
          opacity: 1;
          transform: translateY(0);
        }
        .admin-card:hover {
          transform: translateY(-5px);
          border-left-color: var(--accent);
        }
        .admin-card:hover h4 {
          color: var(--accent);
        }
        .admin-card h4 {
          margin-bottom: 10px;
          transition: color 0.3s;
        }
        .infra-section {
          background: #f8f9fa;
          padding: 60px 0;
        }
        .meeting-card {
          background: var(--primary);
          color: white;
          border-radius: 8px;
          padding: 20px;
        }
        .infra-list {
          list-style-type: none;
          padding-left: 0;
        }
        .infra-list li {
          position: relative;
          padding-left: 20px;
          margin-bottom: 5px;
        }
        .infra-list li::before {
          content: "•";
          color: var(--primary);
          position: absolute;
          left: 0;
        }
        @media (max-width: 768px) {
          .stats-grid, .office-grid, .ward-members-grid {
            grid-template-columns: 1fr;
          }
          .hero-about h1 {
            font-size: 2rem;
          }
          .history-section .row {
            text-align: center;
          }
        }
      `}</style>
      <section className="hero-about">
        <div className="container">
          <h1>{t('aboutVillage.hero.title')}</h1>
          <p>{t('aboutVillage.hero.subtitle')}</p>
        </div>
      </section>
      <section className="history-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h2>{t('aboutVillage.history.title')}</h2>
              <p>{t('aboutVillage.history.content1')}</p>
              <p>{t('aboutVillage.history.content2')}</p>
            </div>
            <div className="col-md-6">
              <img src={aboutImg} className="img-fluid rounded" alt="Tandgaon Village" />
            </div>
          </div>
        </div>
      </section>
      <section className="stats-section">
        <div className="container">
          <h2 className="text-center mb-5">{t('aboutVillage.stats.title')}</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <h3>{villageStats.population.toLocaleString()}</h3>
              <p>{t('aboutVillage.stats.population')}</p>
            </div>
            <div className="stat-card">
              <h3>{villageStats.households.toLocaleString()}</h3>
              <p>{t('aboutVillage.stats.households')}</p>
            </div>
            <div className="stat-card">
              <h3>{villageStats.area.toFixed(1)} sq km</h3>
              <p>{t('aboutVillage.stats.area')}</p>
            </div>
            <div className="stat-card">
              <h3>{villageStats.literacy}%</h3>
              <p>{t('aboutVillage.stats.literacy')}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="ward-section">
        <div className="container">
          <h2 className="text-center mb-4">{t('aboutVillage.wardDivision.title')}</h2>
          <div className="row justify-content-center">
            <div className="col-md-8">
              <ul className="list-group list-group-flush">
                <li className="list-group-item">{t('aboutVillage.wardDivision.ward1')}</li>
                <li className="list-group-item">{t('aboutVillage.wardDivision.ward2')}</li>
                <li className="list-group-item">{t('aboutVillage.wardDivision.ward3')}</li>
                <li className="list-group-item">{t('aboutVillage.wardDivision.ward4')}</li>
                <li className="list-group-item">{t('aboutVillage.wardDivision.ward5')}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="map-section">
        <div className="container">
          <h2 className="text-center mb-4">{t('aboutVillage.map.title')}</h2>
          <div className="map-wrapper">
            <iframe
              title="Village Boundary Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31580.123456789!2d73.987654321!3d18.123456789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2abcdef12345%3A0xabcdef1234567890!2sYour+Village+Name!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0, borderRadius: "12px" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      <section className="office-section">
        <div className="container">
          <h2 className="text-center mb-5">{t('aboutVillage.officeBearers.title')}</h2>
          <div className="office-grid">
            {officeBearers.map((bearer, index) => (
              <div key={index} className="office-card">
                <div className="profile-img">
                  <img src={bearer.image} alt={bearer.title} />
                </div>
                <h3>{bearer.title}</h3>
                <p className="name">{bearer.name}</p>
                <p className="contact">{bearer.contact}</p>
                <p className="email">{bearer.email}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ward-members-section">
        <div className="container">
          <h2 className="text-center mb-5">{t('aboutVillage.wardMembers.title')}</h2>
          <div className="ward-members-grid">
            {wardMembers.map((member, index) => (
              <div key={index} className="ward-member-card">
                <div className="ward-member-img">
                  <img src={member.image} alt={member.ward} />
                </div>
                <h5>{member.ward}</h5>
                <p className="ward-member-name">{member.name}</p>
                <p className="ward-member-contact">{member.contact}</p>
                <p className="ward-member-email">{member.email}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="admin-section" ref={sectionRef}>
        <div className="container">
          <h2>{t('aboutVillage.adminStructure.title')}</h2>
          <div className="admin-grid">
            {adminStructure.map((item, index) => (
              <div key={index} className="admin-card">
                <h4>{item}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="infra-section">
        <div className="container">
          <h2 className="text-center mb-5">{t('aboutVillage.infrastructure.title')}</h2>
          <div className="row">
            <div className="col-md-6">
              <h3>{t('aboutVillage.infrastructure.facilitiesTitle')}</h3>
              <ul className="list-group list-group-flush">
                {infrastructure.map((item, index) => (
                  <li key={index} className="list-group-item">{item}</li>
                ))}
              </ul>
            </div>
            <div className="col-md-6">
              <div className="meeting-card">
                {meetings.length > 0 ? (
                  <>
                    <h3>{meetings[0].title}</h3>
                    <p>{new Date(meetings[0].date).toLocaleDateString()}</p>
                    <p>{meetings[0].location}</p>
                    <p>{meetings[0].agenda}</p>
                    <p>{meetings[0].notice}</p>
                  </>
                ) : (
                  <p>No upcoming meetings</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default AboutVillage;