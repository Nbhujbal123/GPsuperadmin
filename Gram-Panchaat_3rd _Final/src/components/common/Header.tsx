// @ts-nocheck
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "../../styles/Header.css";
import mainLogo from "../../assets/images/logo-nav.png";

const Header = () => {
  const { t, i18n } = useTranslation();
  useEffect(() => {
    const sidebar = document.getElementById("sidebar");
    const sidebarToggle = document.getElementById("sidebarToggle");
    const sidebarClose = document.getElementById("sidebarClose");

    if (sidebarToggle && sidebarClose && sidebar) {
      sidebarToggle.addEventListener("click", () =>
        sidebar.classList.add("active")
      );
      sidebarClose.addEventListener("click", () =>
        sidebar.classList.remove("active")
      );
    }
  }, []);

  return (
    <>
      <div className="top-header py-3">
        <div className="container d-flex align-items-center gap-3 justify-content-between">
          <div className="d-flex align-items-center gap-3">
            <img src={mainLogo} className="logo-img" alt="Logo" />
            <div>
              <h4 className="mb-0 text-success fw-bold">
                {t("home.headerTitle")}
              </h4>
              <small>{t("home.headerSubtitle")}</small>
            </div>
          </div>
          <div className="d-flex align-items-center gap-2 flex-column flex-lg-row">
            <Link
              to="/admin/login"
              className="btn text-white fw-bold btn-sm d-lg-none"
              style={{
                backgroundColor: "#4C9050",
                padding: "4px 12px",
                fontSize: "0.7rem",
              }}
            >
              Admin
            </Link>
            <Link
              to="/admin/login"
              className="btn text-white fw-bold d-none d-lg-inline"
              style={{
                backgroundColor: "#4C9050",
                padding: "4px 12px",
                fontSize: "0.7rem",
                borderRadius: "50px",
                borderRadius: "50px",
              }}
            >
              Admin
            </Link>
            <div className="dropdown">
              <button
                className="btn dropdown-toggle btn-premium-lang"
                type="button"
                id="mobileLanguageDropdown"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                {i18n.language === "mr" ? "मराठी" : "EN"}
              </button>
              <ul
                className="dropdown-menu dropdown-menu-end"
                aria-labelledby="mobileLanguageDropdown"
              >
                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => i18n.changeLanguage("en")}
                  >
                    {t("language.english")}
                  </button>
                </li>
                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => i18n.changeLanguage("mr")}
                  >
                    {t("language.marathi")}
                  </button>
                </li>
              </ul>
            </div>
            <button className="btn btn-light d-lg-none" id="sidebarToggle">
              &#9776;
            </button>
          </div>
        </div>
      </div>
      <div id="sidebar">
        <span className="close-btn" id="sidebarClose">
          &times;
        </span>
        <ul className="list-unstyled mt-3">
          <li className="mb-2">
            <Link to="/" className="text-white text-decoration-none">
              {t("navbar.home")}
            </Link>
          </li>
          <li className="mb-2">
            <Link
              to="/about-village"
              className="text-white text-decoration-none"
            >
              {t("navbar.aboutVillage")}
            </Link>
          </li>
          <li className="mb-2">
            <Link to="/services" className="text-white text-decoration-none">
              {t("navbar.services")}
            </Link>
          </li>
          <li className="mb-2">
            <Link to="/schemes" className="text-white text-decoration-none">
              {t("navbar.schemes")}
            </Link>
          </li>
          <li className="mb-2">
            <Link to="/notices" className="text-white text-decoration-none">
              {t("navbar.notices")}
            </Link>
          </li>
          <li className="mb-2">
            <Link to="/gallery" className="text-white text-decoration-none">
              Gallery
            </Link>
          </li>
          <li className="mb-2">
            <Link to="/contact" className="text-white text-decoration-none">
              {t("navbar.contact")}
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Header;
