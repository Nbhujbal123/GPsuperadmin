// @ts-nocheck
import React from 'react';
import logo1 from '../images/logo1.jpeg';
import logo2 from '../images/logo2.jpeg';
import logo3 from '../images/logo3.jpeg';
import logo5 from '../images/logo5.jpeg';
import logo6 from '../images/logo6.jpeg';
import logo7 from '../images/logo7.jpeg';
import logo8 from '../images/logo8.jpeg';
import logo9 from '../images/logo9.jpeg';

const LogoCarousel = () => {
  return (
    <div id="logoCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="2000">
      <div className="carousel-inner">
        <div className="carousel-item active">
          <div className="d-flex justify-content-around">
            <img src={logo1} className="img-fluid" style={{width: '100px'}} alt="Logo 1" />
            <img src={logo2} className="img-fluid" style={{width: '100px'}} alt="Logo 2" />
            <img src={logo3} className="img-fluid" style={{width: '100px'}} alt="Logo 3" />
            <img src={logo5} className="img-fluid" style={{width: '100px'}} alt="Logo 5" />
            <img src={logo6} className="img-fluid" style={{width: '100px'}} alt="Logo 6" />
          </div>
        </div>
        <div className="carousel-item">
          <div className="d-flex justify-content-around">
            <img src={logo7} className="img-fluid" style={{width: '100px'}} alt="Logo 7" />
            <img src={logo8} className="img-fluid" style={{width: '100px'}} alt="Logo 8" />
            <img src={logo9} className="img-fluid" style={{width: '100px'}} alt="Logo 9" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogoCarousel;