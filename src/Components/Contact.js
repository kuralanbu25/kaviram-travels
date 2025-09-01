import React, { useEffect } from 'react';
import { FaPhoneAlt, FaWhatsapp, FaEnvelope, FaCar } from 'react-icons/fa';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import '../Components/About.css';
import AOS from "aos";
import "aos/dist/aos.css";
import "bootstrap/dist/css/bootstrap.min.css";

export const Contact = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value.trim();
    const email = e.target.email.value.trim();
    const phone = e.target.phone.value.trim();
    const message = e.target.message.value.trim();

    if (!name || !email || !phone || !message) {
      alert("Please fill in all fields.");
      return;
    }

    const encodedMsg = `Hi, I am ${name}%0AEmail: ${email}%0APhone: ${phone}%0AMessage: ${message}`;
    const whatsappLink = `https://wa.me/919159044371?text=${encodedMsg}`;
    window.open(whatsappLink, "_blank");
  };

  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <section
        className="text-white d-flex align-items-center justify-content-center"
        style={{
          background:
            "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://source.unsplash.com/1600x600/?car,travel') no-repeat center center/cover",
          height: '400px',
          textAlign: 'center',
        }}
      >
        <div className="px-3">
          <h1 className="display-4 fw-bold">Contact Kaviram Car Rentals</h1>
          <p className="lead">Quick & Easy Car Booking at Your Fingertips</p>
        </div>
      </section>

      {/* Form Section */}
      <section className="container py-5" style={{ maxWidth: "700px" }}>
        <h2 className="text-center text-dark fw-bold mb-4" data-aos="fade-down">
          Send Us a Message
        </h2>
        <form onSubmit={handleSubmit} className="row g-4" data-aos="fade-up">
          <div className="form-floating col-12">
            <input type="text" name="name" className="form-control shadow-sm " id="floatingName" placeholder="Name" required />
            <label htmlFor="floatingName ">Your Name</label>
          </div>

          <div className="form-floating col-12">
            <input type="email" name="email" className="form-control shadow-sm" id="floatingEmail" placeholder="Email" required />
            <label htmlFor="floatingEmail"> Email address</label>
          </div>

          <div className="form-floating col-12">
            <input type="tel" name="phone" className="form-control shadow-sm" id="floatingPhone" placeholder="Phone" required />
            <label htmlFor="floatingPhone"> Phone Number</label>
          </div>

          <div className="form-floating col-12">
            <textarea name="message" className="form-control shadow-sm" placeholder="Leave a message here" id="floatingMsg" style={{ height: "150px" }} required></textarea>
            <label htmlFor="floatingMsg"> Your Message</label>
          </div>

          <div className="text-center">
            <button type="submit" className="btn btn-success btn-lg px-4 py-2 shadow">
              <FaWhatsapp className="me-2" /> Send Message
            </button>
          </div>
        </form>
      </section>

      {/* Contact Info Section */}
      <section className="container py-5 text-center">
        <h2 className="text-dark mb-4 fw-bold">Contact Options</h2>
        <p className="lead text-muted mb-5">
          Whether you're planning a city trip or an outstation ride, we’re here to help.
        </p>

        <div className="row g-4 justify-content-center">
          {/* Phone */}
          <div className="col-sm-10 col-md-4">
            <a href="tel:+919159044371" className="text-decoration-none text-dark">
              <div className="p-4 bg-white rounded shadow-sm h-100 hover-shadow transition">
                <FaPhoneAlt size={32} className="mb-3 text-primary" />
                <h5 className="fw-bold">Call Us</h5>
                <p>+91 91590 44371</p>
              </div>
            </a>
          </div>

          {/* WhatsApp */}
          <div className="col-sm-10 col-md-4">
            <a
              href="https://wa.me/919159044371"
              target="_blank"
              rel="noopener noreferrer"
              className="text-decoration-none text-dark"
            >
              <div className="p-4 bg-white rounded shadow-sm h-100 hover-shadow transition">
                <FaWhatsapp size={32} className="mb-3 text-success" />
                <h5 className="fw-bold">WhatsApp</h5>
                <p>Chat with our booking team instantly</p>
              </div>
            </a>
          </div>

          {/* Email */}
          <div className="col-sm-10 col-md-4">
            <a
              href="mailto:kaviramtravels@gmail.com"
              className="text-decoration-none text-dark"
            >
              <div className="p-4 bg-white rounded shadow-sm h-100 hover-shadow transition">
                <FaEnvelope size={32} className="mb-3 text-danger" />
                <h5 className="fw-bold">Email</h5>
                <p>kaviramtravelstnj@gmail.com</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className=" text-white text-center py-5"  style={{
          background: "linear-gradient(rgba(77, 77, 80, 0.6), rgba(0,0,50,0.6)), url('https://source.unsplash.com/1600x800/?india,temple') center/cover no-repeat",
        }}>
        <div className="container">
          <FaCar size={50} className="mb-3 text-warning" />
          <h2 className="mb-3">Need a Car Right Away?</h2>
          <p className="lead mb-4">Instant bookings with driver, clean cabs, and best prices!</p>
          <a href="tel:+919159044371" className="btn btn-light btn-lg fw-bold">
            Book a Ride Now
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};
