import "./App.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap/dist/css/bootstrap.min.css";
import Herosection from "./components/Herosection";
import Navbar from "./components/Navbar";
import Aboutsection from "./components/Aboutsection";
import ServicesSection from "./components/ServicesSection";
import Health from "./components/Health";
import DepartmentsSection from "./components/DepartmentsSection";
import Doctorssection from "./components/Doctorssection";
import Footer from "./components/Footer";
import ContactSection from "./components/ContactSection";
const App = () => {
  return (
    <div>
      <Navbar />
      <Herosection />
      <Aboutsection />
      <ServicesSection />
      <Health />
      <DepartmentsSection />
      <Doctorssection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default App;
