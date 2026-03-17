// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { useTranslation } from "react-i18next";
import '../styles/global.css';
import Header from '../components/common/Header.tsx';
import Navbar from '../components/Navbar/Navbar.tsx';
import Footer from '../components/Footer/Footer.tsx';
import heroImg from '../assets/images/hero-sections-img.png';

const Contact = () => {
  const { t } = useTranslation();
  const [contactData, setContactData] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchContact = async () => {
      try {
        const response = await fetch('http://localhost:54112/api/contact');
        if (response.ok) {
          const data = await response.json();
          setContactData(data);
        }
      } catch (error) {
        console.error('Error fetching contact data:', error);
      }
    };
    fetchContact();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('http://localhost:54112/api/contact/message', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        alert(t('contact.page.thankYouMessage') || 'Thank you for your message! We will get back to you soon.');
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
      } else {
        alert('Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Error sending message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Header />
      <Navbar />
      <style>{`
        .hero-contact {
          background: linear-gradient(to right, var(--primary), var(--accent)), url(${heroImg}) no-repeat center center / cover;
          color: white;
          padding: 60px 0;
          text-align: center;
        }
        .hero-contact h1 {
          font-size: 3rem;
          margin-bottom: 10px;
        }
        .hero-contact p {
          font-size: 1.2rem;
        }
        .contact-section {
          padding: 60px 0;
          background: #f8f9fa;
        }
        .contact-form-section {
          background: white;
          padding: 40px;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
        }
        .form-group {
          margin-bottom: 20px;
        }
        .form-label {
          font-weight: 600;
          color: var(--primary);
          margin-bottom: 5px;
          display: block;
        }
        .form-control {
          width: 100%;
          padding: 12px;
          border: 1px solid #ddd;
          border-radius: 6px;
          font-size: 1rem;
        }
        .form-control:focus {
          outline: none;
          border-color: var(--primary);
          box-shadow: 0 0 0 2px rgba(46, 125, 50, 0.2);
        }
        .textarea {
          min-height: 120px;
          resize: vertical;
        }
        .submit-btn {
          background: var(--primary);
          color: white;
          border: none;
          padding: 12px 30px;
          border-radius: 6px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.3s;
        }
        .submit-btn:hover {
          background: var(--accent);
        }
        .contact-info-section {
          background: white;
          padding: 40px;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
        }
        .contact-item {
          display: flex;
          align-items: center;
          margin-bottom: 20px;
        }
        .contact-icon {
         border-radius: 50%;
          background: #f4f6f8;
          color: var(--primary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 20px;
          font-size: 1.2rem;
        }
        .contact-details h5 {
          color: var(--primary);
          margin-bottom: 5px;
          font-weight: 600;
        }
        .contact-details p {
          margin: 0;
          color: #666;
        }
        @media (max-width: 768px) {
          .hero-contact h1 {
            font-size: 2rem;
          }
          .contact-form-section, .contact-info-section {
            padding: 20px;
          }
        }
      `}</style>
      <section className="hero-contact">
        <div className="container">
          <h1>{contactData?.heroTitle || t("contact.page.heroTitle")}</h1>
          <p>{contactData?.heroSubtitle || t("contact.page.heroSubtitle")}</p>
        </div>
      </section>

      <section className="contact-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mb-4">
              <div className="contact-form-section">
                <h3 className="section-title mb-4">{contactData?.formTitle || t("contact.page.formTitle")}</h3>
                <p className="mb-4">{contactData?.formDescription || t("contact.page.formDescription")}</p>
                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-6">
                      <div className="form-group">
                        <label className="form-label">{t("contact.page.fullName")}</label>
                        <input
                          type="text"
                          name="name"
                          className="form-control"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label className="form-label">{t("contact.page.emailAddress")}</label>
                        <input
                          type="email"
                          name="email"
                          className="form-control"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-6">
                      <div className="form-group">
                        <label className="form-label">{t("contact.page.phoneNumber")}</label>
                        <input
                          type="tel"
                          name="phone"
                          className="form-control"
                          value={formData.phone}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label className="form-label">{t("contact.page.subject")}</label>
                        <input
                          type="text"
                          name="subject"
                          className="form-control"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">{t("contact.page.message")}</label>
                    <textarea
                      name="message"
                      className="form-control textarea"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>
                  <button type="submit" className="submit-btn" disabled={loading}>
                    {loading ? 'Sending...' : t("contact.page.sendMessage")}
                  </button>
                </form>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="contact-info-section">
                <h3 className="section-title mb-4">{contactData?.contactInfoTitle || t("contact.page.contactInfoTitle")}</h3>
                <div className="contact-item">
                  <div className="contact-icon">📍</div>
                  <div className="contact-details">
                    <h5>{contactData?.addressTitle || t("contact.page.addressTitle")}</h5>
                    <p>{contactData?.addressText || t("contact.page.addressText")}</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">📞</div>
                  <div className="contact-details">
                    <h5>{contactData?.phoneTitle || t("contact.page.phoneTitle")}</h5>
                    <p>{contactData?.phoneText || t("contact.page.phoneText")}</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">✉️</div>
                  <div className="contact-details">
                    <h5>{contactData?.emailTitle || t("contact.page.emailTitle")}</h5>
                    <p>{contactData?.emailText || t("contact.page.emailText")}</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">🕒</div>
                  <div className="contact-details">
                    <h5>{contactData?.officeHoursTitle || t("contact.page.officeHoursTitle")}</h5>
                    <p>{contactData?.officeHoursText || t("contact.page.officeHoursText")}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Contact;