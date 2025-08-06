import React from "react";

const Aboutsection = () => {
  return (
    <div className="container">
      <div className="row align-items-center">
        {/* Image Column */}
        <div className="col-lg-6 mb-4 mb-lg-0">
          <img
            src="./about.jpg.webp"
            alt="About Us"
            className="img-fluid shadow"
          />
        </div>

        {/* Text Column */}
        <div className="col-lg-6">
          <h1 className="fw-bold mb-3">
            We Are <span className="text-primary">HealthFirst</span> — A Trusted
            Medical Clinic
          </h1>
          <p className="text-muted">
            At HealthFirst, we believe healthcare should be accessible,
            compassionate, and driven by excellence. With state-of-the-art
            facilities and a team of dedicated professionals, we offer a full
            range of medical services tailored to your needs.
          </p>
          <button className="btn btn-primary mt-3">Contact Us</button>
        </div>
      </div>
    </div>
  );
};

export default Aboutsection;
