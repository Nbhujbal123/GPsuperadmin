// @ts-nocheck
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "../../styles/Footer.css";
import logo from "../../assets/images/logo-nav.png";

const Footer = () => {
  const { t } = useTranslation();
  const [contactData, setContactData] = useState(null);

  useEffect(() => {
    const fetchContact = async () => {
      try {
        const response = await fetch("http://localhost:54112/api/contact");
        if (response.ok) {
          const data = await response.json();
          setContactData(data);
        }
      } catch (error) {
        console.error("Error fetching contact data:", error);
      }
    };
    fetchContact();
  }, []);

  return (
    <footer
      style={{
        background: "var(--primary)",
        color: "#fff",
        padding: "40px 0 20px",
      }}
    >
      <div className="container">
        <div className="row">
          <div className="col-md-3 mb-4">
            <img
              src={logo}
              className="logo-img mb-3"
              style={{ width: "70px" }}
              alt="Logo"
            />
            <h5>{t("footer.title")}</h5>
            <p>{t("footer.description")}</p>
          </div>
          <div className="col-md-3 mb-4">
            <h5>{t("footer.quickLinks")}</h5>
            <ul className="list-unstyled">
              {/* Added Home Link */}
              <li>
                <Link to="/">{t("navbar.home")}</Link>
              </li>
              {/* Fixed Links for About, Services, Schemes, and Notices */}
              <li>
                <Link to="/about-village">{t("navbar.aboutVillage")}</Link>
              </li>
              <li>
                <Link to="/services">{t("navbar.services")}</Link>
              </li>
              <li>
                <Link to="/schemes">{t("navbar.schemes")}</Link>
              </li>
              <li>
                <Link to="/notices">{t("navbar.notices")}</Link>
              </li>
              {/* Added Contact Link */}
              <li>
                <Link to="/contact">{t("navbar.contact")}</Link>
              </li>
            </ul>
          </div>
          <div className="col-md-3 mb-4">
            <h5>{t("footer.contactInfo")}</h5>
            <p>
              <i className="bi bi-telephone"></i>{" "}
              {contactData?.phoneText || t("footer.phone")}
            </p>
            <p>
              <i className="bi bi-envelope"></i>{" "}
              {contactData?.emailText || t("footer.email")}
            </p>
            <p>
              <i className="bi bi-clock"></i>{" "}
              {contactData?.officeHoursText || t("footer.hours")}
            </p>
          </div>
          <div className="col-md-3 mb-4">
            <h5>{t("footer.address")}</h5>
            <p>{contactData?.addressText || t("footer.addressText")}</p>
          </div>
        </div>
        <hr style={{ borderColor: "rgba(255,255,255,0.3)" }} />
        <div className="text-center">
          <p className="mb-1">{t("footer.copyright")}</p>
          <small>{t("footer.designed")}</small>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
