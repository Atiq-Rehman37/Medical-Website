import DoctorCard from "./Doctorcard";

const doctors = [
  {
    name: "Dr. Sarah Khan",
    department: "Cardiology",
    image: "/dept.webp", // ✅ Image in /public
    description: "Expert in heart care with 10+ years of experience.",
  },
  {
    name: "Dr. Ali Raza",
    department: "Neurology",
    image: "/dept.webp",
    description: "Specialist in brain and nervous system disorders.",
  },
  {
    name: "Dr. Ayesha Ahmed",
    department: "Dermatology",
    image: "/dept.webp",
    description: "Skin care professional focused on clear results.",
  },
  {
    name: "Dr. Ali Raza",
    department: "Neurology",
    image: "/dept.webp",
    description: "Specialist in brain and nervous system disorders.",
  },
];
const Doctorssection = () => {
  return (
    <div className="container">
      <div className="row text-center py-5">
        <h1 className="fw-bold mb-3">Our Qualified Doctors</h1>
        <p className="text-muted">
          Separated they live in. A small river named Duden flows by their place
          and supplies it with the necessary regelialia. It is a paradisematic
          country
        </p>
      </div>
      <div className="row py-4">
        {doctors.map((doc, index) => (
          <DoctorCard key={index} doctor={doc} />
        ))}
      </div>
    </div>
  );
};

export default Doctorssection;
