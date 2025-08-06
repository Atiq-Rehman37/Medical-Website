import { useState } from "react";
import { FaStethoscope } from "react-icons/fa";

const departments = [
  "Neurology",
  "Opthalmology",
  "Nuclear Magnetic",
  "Surgical",
  "Cardiology",
  "X-ray",
  "Dental",
  "Cardiology",
  "Traumatology",
];

const DepartmentsSection = () => {
  const [hower, sethower] = useState(null);
  return (
    <div className="container-fluid">
      <div className="row">
        {/* Left side: Image */}
        <div className="col-lg-4">
          <img
            src="/dept.webp"
            alt="Doctor"
            className="img-fluid h-100 w-100 object-fit-cover"
          />
        </div>

        {/* Right side: Departments Grid */}
        <div className="col-lg-8 border-start border-primary border-5">
          <div className="row">
            {departments.map((dept, index) => (
              <div
                key={index}
                className={`col-md-4 text-center border p-5 ${
                  hower === index ? "bg-primary text-white" : "bg-light"
                }`}
              >
                <div
                  onMouseEnter={() => {
                    sethower(index);
                  }}
                  onMouseLeave={() => {
                    sethower(null);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  <FaStethoscope
                    size={36}
                    className={` mb-3 ${
                      hower === index ? "text-white" : "text-primary"
                    }`}
                  />
                  <h5 className="fw-bold">{dept}</h5>
                  <p
                    className={` small ${
                      hower === index ? "text-white" : "text-muted"
                    }`}
                  >
                    Far far away, behind the word mountains
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DepartmentsSection;
