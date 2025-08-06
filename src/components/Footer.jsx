import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaArrowRight,
} from "react-icons/fa";
// import { FaArrowRight } from "react-icons/fa";
import "./Footer.css";
const Footer = () => {
  return (
    <footer className="bg-light text-dark pt-5 pb-4 border-top">
      <div className="container">
        <div className="row gy-4">
          {/* Brand/Intro */}
          <div className="col-md-4">
            <h4 className="fw-bold text-primary">HealthFirst</h4>
            <p className="text-muted">
              Your trusted partner for expert care and compassionate medical
              services.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4">
            <h5 className="mb-3 text-uppercase">Quick Links</h5>
            <ul className="list-unstyled">
              {[
                "Home",
                "About",
                "Departments",
                "Doctors",
                "Appointment",
                "Contact",
              ].map((link, i) => (
                <li key={i} className="mb-2">
                  <a
                    href="#"
                    className="text-primary text-decoration-none fw-semibold"
                  >
                    <FaArrowRight className="me-2" /> {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info + Social Icons */}
          <div className="col-md-4">
            <h5 className="mb-3 text-uppercase">Contact Us</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <FaPhoneAlt size={20} className="me-2 text-primary" />
                +92 342 7621056
              </li>
              <li className="mb-2 text-primary">
                <FaEnvelope size={20} className="me-2 text-primary" />
                healthfirst7@gmail.com
              </li>
              <li className="text-primary mb-2">
                <FaMapMarkerAlt size={20} className="me-2 text-primary" />
                Islamabad, Pakistan
              </li>
            </ul>

            {/* Social Icons */}
            <div className="d-flex gap-3 mt-3">
              <a href="#" className="social-icon-light">
                <FaFacebookF />
              </a>
              <a href="#" className="social-icon-light">
                <FaTwitter />
              </a>
              <a href="#" className="social-icon-light">
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <hr className="mt-4" />
        <div className="text-center text-muted small">
          &copy; {new Date().getFullYear()} HealthFirst. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
