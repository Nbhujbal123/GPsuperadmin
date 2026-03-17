// @ts-nocheck
import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "../../styles/Navbar.css";

const Navbar = () => {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark d-none d-lg-block">
      <div className="container">
        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                {t("navbar.home")}
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about-village">
                {t("navbar.aboutVillage")}
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/services">
                {t("navbar.services")}
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/schemes">
                {t("navbar.schemes")}
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/notices">
                {t("navbar.notices")}
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/gallery">
                Gallery
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">
                {t("navbar.contact")}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
