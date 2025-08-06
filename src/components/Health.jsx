import React from "react";
import "./Herosection.css";

const Health = () => {
  return (
    <div className="healthsection d-flex align-items-center text-white">
      <div className="container">
        <div className="row">
          <div className="col-12 text-center">
            <h1 className="mb-3 display-4 fw-bold">
              Your Health is Our Priority
            </h1>
            <p className="mb-4">
              We can manage your dream building. A small river named Duden flows
              by their place.
            </p>
            <button className="btn btn-primary">Search Places</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Health;
