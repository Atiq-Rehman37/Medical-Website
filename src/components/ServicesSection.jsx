import React from "react";
import { FaAmbulance, FaUserMd, FaStethoscope, FaClock } from "react-icons/fa";

const ServicesSection = () => {
  return (
    <section className="bg-light">
      <div className="container">
        <div className="row">
          {/* Left Column: Services Grid */}
          <div className="col-lg-8 py-3 my-4 d-flex justify-content-center flex-column">
            <h1 className="fw-bold mb-4">Our Services</h1>
            <div className="row">
              {/* Service 1 */}
              <div className="col-sm-6 mb-4 d-flex">
                <div className="me-3 p-3">
                  <FaAmbulance size={30} className="text-danger" />
                </div>
                <div>
                  <h6 className="fw-bold">Emergency Services</h6>
                  <p className="text-muted small">
                    A small river named Duden flows by their place and supplies
                    it with the necessary regelialia.
                  </p>
                </div>
              </div>

              {/* Service 2 */}
              <div className="col-sm-6 mb-4 d-flex">
                <div className="me-3 p-3 ">
                  <FaUserMd size={30} className="text-danger" />
                </div>
                <div>
                  <h6 className="fw-bold">Qualified Doctors</h6>
                  <p className="text-muted small">
                    A small river named Duden flows by their place and supplies
                    it with the necessary regelialia.
                  </p>
                </div>
              </div>

              {/* Service 3 */}
              <div className="col-sm-6 mb-4 d-flex">
                <div className="me-3 p-3">
                  <FaStethoscope size={30} className="text-danger" />
                </div>
                <div>
                  <h6 className="fw-bold">Outdoors Checkup</h6>
                  <p className="text-muted small">
                    A small river named Duden flows by their place and supplies
                    it with the necessary regelialia.
                  </p>
                </div>
              </div>

              {/* Service 4 */}
              <div className="col-sm-6 mb-4 d-flex">
                <div className="me-3 p-3">
                  <FaClock size={30} className="text-danger" />
                </div>
                <div>
                  <h6 className="fw-bold">24 Hours Service</h6>
                  <p className="text-muted small">
                    A small river named Duden flows by their place and supplies
                    it with the necessary regelialia.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Free Consultation Form */}
          <div className="col-lg-4 bg-white my-4 py-3">
            <h6 className="text-primary text-uppercase fw-bold mb-4">
              Free Consultation
            </h6>
            <form>
              <div className="mb-3">
                <input
                  type="text"
                  className="form-control rounded-pill"
                  placeholder="First Name"
                />
              </div>
              <div className="mb-3">
                <input
                  type="text"
                  className="form-control rounded-pill"
                  placeholder="Last Name"
                />
              </div>
              <div className="mb-3">
                <select className="form-select rounded-pill">
                  <option>Select Your Services</option>
                  <option>Cardiology</option>
                  <option>Dental</option>
                  <option>Orthopedics</option>
                </select>
              </div>
              <div className="mb-3">
                <input
                  type="tel"
                  className="form-control rounded-pill"
                  placeholder="Phone"
                />
              </div>
              <div className="mb-3">
                <input type="date" className="form-control rounded-pill" />
              </div>
              <div className="mb-3">
                <input type="time" className="form-control rounded-pill" />
              </div>
              <div className="mb-3">
                <textarea
                  className="form-control rounded"
                  rows="3"
                  placeholder="Message"
                ></textarea>
              </div>
              <button
                type="submit"
                className="btn btn-primary rounded-pill w-100"
              >
                Submit Request
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
