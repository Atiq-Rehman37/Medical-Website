import React from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaPaperPlane,
  FaGlobe,
} from "react-icons/fa";

const contactInfo = [
  {
    icon: <FaMapMarkerAlt size={24} />,
    title: "ADDRESS",
    text: "198 West 21th Street, Lahore, Pakistan",
  },
  {
    icon: <FaPhoneAlt size={24} />,
    title: "CONTACT NUMBER",
    text: "+92 342 7621056",
  },
  {
    icon: <FaPaperPlane size={24} />,
    title: "EMAIL ADDRESS",
    text: "healthfirst7@gmail.com",
  },
  {
    icon: <FaGlobe size={24} />,
    title: "WEBSITE",
    text: "www.healthfirst.com",
  },
];

const ContactSection = () => {
  return (
    <section className="py-5 bg-white text-center">
      <div className="container">
        <h2 className="fw-bold mb-3">Contact Us</h2>
        <p className="text-muted mb-5">
          Far far away, behind the word mountains, far from the countries
          Vokalia and Consonantia
        </p>

        {/* Contact Info Cards */}
        <div className="row justify-content-center">
          {contactInfo.map((item, index) => (
            <div key={index} className="col-md-3 col-sm-6 mb-4">
              <div className="p-4 bg-light rounded-3 h-100">
                <div
                  className="bg-white rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                  style={{ width: "70px", height: "70px" }}
                >
                  <div className="text-primary">{item.icon}</div>
                </div>
                <h6 className="fw-bold mb-2">{item.title}</h6>
                <p className="text-muted small mb-0">{item.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Form + Map Row */}
        <div className="row mt-5 text-start">
          {/* Contact Form */}
          <div className="col-md-6 mb-4">
            <h4 className="fw-bold mb-3">Send Us a Message</h4>
            <form>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Your Name"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Your Email"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea
                  className="form-control"
                  rows="4"
                  placeholder="Your Message"
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary px-4">
                Send Message
              </button>
            </form>
          </div>

          {/* Embedded Google Map */}
          <div className="col-md-6 mb-4">
            <h4 className="fw-bold mb-3">Our Location</h4>
            <div
              className="rounded overflow-hidden shadow-sm"
              style={{ height: "100%" }}
            >
              <iframe
                title="islamabad-map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d212393.80243513292!2d72.91062072420634!3d33.6163726258279!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df955d92c4d6a3%3A0x9174dfc477d1d07!2sIslamabad!5e0!3m2!1sen!2s!4v1695635407637!5m2!1sen!2s"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
