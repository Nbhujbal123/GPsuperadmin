// @ts-nocheck
import React, { useState } from 'react';
import { useTranslation } from "react-i18next";
import '../../styles/About.css';
import aboutImg from '../../assets/images/about-us.webp';

const About = () => {
  const { t } = useTranslation();
  const [showExtra, setShowExtra] = useState(false);

  const toggleExtra = () => {
    setShowExtra(!showExtra);
  };

  return (
    <section style={{background: '#f2f7c9', padding: '40px 0'}}>
      <div className="container my-5">
        <h3 className="section-title">{t("home.about.sectionTitle")}</h3>
        <h4>{t("home.about.glanceTitle")}</h4>
        <div className="row d-flex align-items-center">
          <div className="col-md-6">
            <img src={aboutImg} className="img-fluid rounded" alt="Tandgaon Village" />
          </div>
          <div className="col-md-6" style={{textAlign: 'justify'}}>
            <p>{t("home.about.content1")} <br />{t("home.about.content1b")}</p>
            <p style={{display: showExtra ? 'block' : 'none'}}>{t("home.about.content2")}</p>
            <button id="learn-more-btn" className="btn btn-primary mt-3" onClick={toggleExtra} style={{display: showExtra ? 'none' : 'inline-block'}}>{t("home.about.learnMore")}</button>
            <button id="show-less-btn" className="btn btn-secondary mt-3" onClick={toggleExtra} style={{display: showExtra ? 'inline-block' : 'none'}}>{t("home.about.showLess")}</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;