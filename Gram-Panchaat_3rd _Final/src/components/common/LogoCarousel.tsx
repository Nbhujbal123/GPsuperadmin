// @ts-nocheck
import React from 'react';
import logo1 from '../../assets/images/logo1.jpeg';
import logo2 from '../../assets/images/logo2.jpeg';
import logo3 from '../../assets/images/logo3.jpeg';
import logo4 from '../../assets/images/logo9.jpeg';
import logo5 from '../../assets/images/logo5.jpeg';
import logo6 from '../../assets/images/logo6.jpeg';
import logo7 from '../../assets/images/logo7.jpeg';
import logo8 from '../../assets/images/logo8.jpeg';

const LogoCarousel = () => {
  return (
    <div className="logo-slider">
      <div className="logos">
        <div className="logos-inner">
          <img src={logo1} alt="Logo 1" />
          <img src={logo2} alt="Logo 2" />
          <img src={logo3} alt="Logo 3" />
          <img src={logo4} alt="Logo 4" />
          <img src={logo5} alt="Logo 5" />
          <img src={logo6} alt="Logo 6" />
          <img src={logo7} alt="Logo 7" />
          <img src={logo8} alt="Logo 8" />
          {/* Duplicate for seamless scroll */}
          <img src={logo1} alt="Logo 1" />
          <img src={logo2} alt="Logo 2" />
          <img src={logo3} alt="Logo 3" />
          <img src={logo4} alt="Logo 4" />
          <img src={logo5} alt="Logo 5" />
          <img src={logo6} alt="Logo 6" />
          <img src={logo7} alt="Logo 7" />
          <img src={logo8} alt="Logo 8" />
        </div>
      </div>
    </div>
  );
};

export default LogoCarousel;