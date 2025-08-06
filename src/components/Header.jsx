import React from "react";
const Header = () => {
  return (
    <nav
      className="navbar navbar-expand-lg sticky-top py-3"
      style={{ backgroundColor: "rgba(255, 255, 255, 0.7)" }}
    >
      <div className="container">
        <a className="navbar-brand fw-bold text-primary" href="#">
          HEALTH FIRST
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-3 fw-medium">
            <li className="nav-item nav">
              <a className="nav-link text-black" href="#">
                Home
              </a>
            </li>
            <li className="nav-item nav">
              <a className="nav-link text-black" href="#">
                About
              </a>
            </li>
            <li className="nav-item nav">
              <a className="nav-link text-black" href="#">
                Department
              </a>
            </li>
            <li className="nav-item nav">
              <a className="nav-link text-black" href="#">
                Doctors
              </a>
            </li>
            <li className="nav- nav">
              <a className="nav-link text-black" href="#">
                Contact
              </a>
            </li>
            <li className="nav-item">
              <a className="btn btn-primary">Appointment</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
