// @ts-nocheck

import React from 'react';



const Services = () => {
  return (
    <section className="container my-5">
      <h3 className="section-title">Citizen Services</h3>
      <div id="serviceCarousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <div className="row g-4">
              <div className="col-md-3"><div className="card service-card p-3 text-center"><h6>Road Development</h6><p>Maintenance of village roads & connectivity.</p></div></div>
              <div className="col-md-3"><div className="card service-card p-3 text-center"><h6>Water Supply</h6><p>Clean drinking water for all households.</p></div></div>
              <div className="col-md-3"><div className="card service-card p-3 text-center"><h6>Sanitation</h6><p>Cleanliness drives & waste management.</p></div></div>
              <div className="col-md-3"><div className="card service-card p-3 text-center"><h6>Certificates</h6><p>Birth, death & residence certificates.</p></div></div>
            </div>
          </div>
          <div className="carousel-item">
            <div className="row g-4">
              <div className="col-md-3"><div className="card service-card p-3 text-center"><h6>Welfare Schemes</h6><p>Access to government benefits.</p></div></div>
              <div className="col-md-3"><div className="card service-card p-3 text-center"><h6>Health Programs</h6><p>Medical camps & awareness programs.</p></div></div>
              <div className="col-md-3"><div className="card service-card p-3 text-center"><h6>Education Support</h6><p>School infrastructure & scholarships.</p></div></div>
              <div className="col-md-3"><div className="card service-card p-3 text-center"><h6>Grievance Cell</h6><p>Citizen complaints & resolutions.</p></div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
