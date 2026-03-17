// @ts-nocheck
import React from "react";
import { useTranslation } from "react-i18next";

const Services = () => {
  const { t } = useTranslation();
  return (
    <section className="container my-5">
      <h3 className="section-title">
        {t("home.services.citizenServicesTitle")}
      </h3>
      <div
        id="serviceCarousel"
        className="carousel slide"
        data-bs-ride="carousel"
        data-bs-interval="3000"
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
            <div className="row g-4">
              <div className="col-md-3">
                <div className="card service-card p-3 text-center">
                  <h6>{t("home.services.cards.roadDevelopment.title")}</h6>
                  <p>{t("home.services.cards.roadDevelopment.description")}</p>
                </div>
              </div>
              <div className="col-md-3">
                <div className="card service-card p-3 text-center">
                  <h6>{t("home.services.cards.waterSupply.title")}</h6>
                  <p>{t("home.services.cards.waterSupply.description")}</p>
                </div>
              </div>
              <div className="col-md-3">
                <div className="card service-card p-3 text-center">
                  <h6>{t("home.services.cards.sanitation.title")}</h6>
                  <p>{t("home.services.cards.sanitation.description")}</p>
                </div>
              </div>
              <div className="col-md-3">
                <div className="card service-card p-3 text-center">
                  <h6>{t("home.services.cards.certificates.title")}</h6>
                  <p>{t("home.services.cards.certificates.description")}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="carousel-item">
            <div className="row g-4">
              <div className="col-md-3">
                <div className="card service-card p-3 text-center">
                  <h6>{t("home.services.cards.welfareSchemes.title")}</h6>
                  <p>{t("home.services.cards.welfareSchemes.description")}</p>
                </div>
              </div>
              <div className="col-md-3">
                <div className="card service-card p-3 text-center">
                  <h6>{t("home.services.cards.healthPrograms.title")}</h6>
                  <p>{t("home.services.cards.healthPrograms.description")}</p>
                </div>
              </div>
              <div className="col-md-3">
                <div className="card service-card p-3 text-center">
                  <h6>{t("home.services.cards.educationSupport.title")}</h6>
                  <p>{t("home.services.cards.educationSupport.description")}</p>
                </div>
              </div>
              <div className="col-md-3">
                <div className="card service-card p-3 text-center">
                  <h6>{t("home.services.cards.grievanceCell.title")}</h6>
                  <p>{t("home.services.cards.grievanceCell.description")}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
