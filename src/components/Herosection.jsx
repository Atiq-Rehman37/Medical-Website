import Header from "./Header";
import "./Herosection.css";

const Herosection = () => {
  return (
    <div>
      <Header />
      <section className="hero-section d-flex align-items-center">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 text-start">
              <p className="text-primary fw-bold fs-4">
                Welcome to HealthFirst
              </p>
              <h1 className="display-4 fw-bold mb-3 text-dark">
                We are here, <br />
                For Your Care
              </h1>
              <p className="text-secondary mb-4 text-dark">
                Your health matters. At HealthFirst, we provide expert medical
                care, trusted by families and communities — because every life
                deserves attention, compassion, and excellence.
              </p>
              <button className="btn btn-primary">Make an Appointment</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Herosection;
