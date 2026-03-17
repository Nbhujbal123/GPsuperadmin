// @ts-nocheck
import React from 'react';
import { useTranslation } from "react-i18next";
import '../../styles/Hero.css';
import home1 from '../../assets/images/home1.jpeg';
import home2 from '../../assets/images/home2.jpeg';
import home3 from '../../assets/images/home3.jpeg';

const Hero = () => {
  const { t } = useTranslation();
  return (
    <div id="mainCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="3000">
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img src={home1} className="d-block w-100" alt="Slide 1" />
          <div className="carousel-caption">
            <h4>{t("home.hero.slide1.title")}</h4>
            <p>{t("home.hero.slide1.subtitle")}</p>
          </div>
        </div>
        <div className="carousel-item">
          <img src={home2} className="d-block w-100" alt="Slide 2" />
          <div className="carousel-caption">
            <h4>{t("home.hero.slide2.title")}</h4>
            <p>{t("home.hero.slide2.subtitle")}</p>
          </div>
        </div>
        <div className="carousel-item">
          <img src={home3} className="d-block w-100" alt="Slide 3" />
          <div className="carousel-caption">
            <h4>{t("home.hero.slide3.title")}</h4>
            <p>{t("home.hero.slide3.subtitle")}</p>
          </div>
        </div>
      </div>
      <button className="carousel-control-prev" type="button" data-bs-target="#mainCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#mainCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
};

export default Hero;