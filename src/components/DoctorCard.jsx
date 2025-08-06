import React from "react";
import { FaUserMd } from "react-icons/fa";

const DoctorCard = ({ doctor }) => {
  return (
    <div className="col-md-3 mb-4">
      <div className="card border-0 text-center">
        {/* Doctor Image */}
        <img
          src={doctor.image}
          alt={doctor.name}
          className="card-img-top"
          style={{ height: "230px", objectFit: "cover" }}
        />

        {/* Card Body */}
        <div className="card-body">
          <h5 className="card-title fw-bold">{doctor.name}</h5>
          <h6 className="text-primary mb-2">
            <FaUserMd className="me-1" />
            {doctor.department}
          </h6>
          <p className="card-text text-muted">{doctor.description}</p>
          <button className="btn btn-outline-primary">Book Now</button>
        </div>
      </div>
    </div>
  );
};

export default DoctorCard;
