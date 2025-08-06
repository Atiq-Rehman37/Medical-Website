import React from "react";
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Navbar = () => {
  return (
    <div className="bg-primary text-white py-2">
      <div className="container d-flex justify-content-between align-items-center flex-wrap gap-2">
        <div className="d-flex align-items-center">
          <FaPhoneAlt className="me-2" />
          <span>+92 34276210</span>
        </div>
        <div className="d-flex align-items-center">
          <FaEnvelope className="me-2" />
          <span>HealthF7@gmail.com</span>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
