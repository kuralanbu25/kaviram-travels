import React, { useEffect } from 'react'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import AOS from 'aos';
import 'aos/dist/aos.css';
import "../Components/Home.css";
import "../Components/About.css";

// Import your images (make sure these exist in your ./img folder)
import templeImg from './img/temple.jpg';
import familyImg from './img/fam.jpg';
import luxuryImg from './img/lux.webp';
import airportImg from './img/air.webp';
import groupImg from './img/grp.jpg';
import customImg from './img/cus.jpg';

export const Services = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  // Array with service title + image
  const servicesData = [
    { title: "Temple Tours", img: templeImg },
    { title: "Family Trips", img: familyImg },
    { title: "Luxury Rides", img: luxuryImg },
    { title: "Airport Transfers", img: airportImg },
    { title: "Group Tours", img: groupImg },
    { title: "Custom Packages", img: customImg },
  ];

  return (
    <div className="services-page bg-light">
      <Navbar />

      {/* Hero Section */}
      <section
        className="services-hero text-white d-flex align-items-center justify-content-center"
        style={{
          background: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://source.unsplash.com/1600x600/?cab,travel') no-repeat center center/cover",
          height: '400px',
          textAlign: 'center',
        }}
      >
        <div data-aos="fade-down">
          <h1 className="display-4 fw-bold">Our Services</h1>
          <p className="lead">Quality Rides. Customized Experiences. Affordable Prices.</p>
        </div>
      </section>

      {/* Services Section */}
      <section className="container py-5">
        <div className="row g-4 text-center">
          {servicesData.map((service, i) => (
            <div className="col-md-4" key={i} data-aos="zoom-in" data-aos-delay={i * 100}>
              <div className="card h-100 shadow service-card border-0">
                <img
                  src={service.img}
                  alt={service.title}
                  className="card-img-top"
                />
                <div className="card-body">
                  <h5 className="card-title text-dark fw-bold">{service.title}</h5>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tariff Tables */}
      <section className="container py-5">
        <div className="row">
          {/* One Way Drop Taxi */}
          <div className="col-lg-6 mb-4">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h4 className="text-center text-primary mb-3">🛣️ One Way Drop Taxi Services</h4>
                <div className="table-responsive">
                  <table className="table table-bordered text-center mb-0">
                    <thead className="table-primary">
                      <tr>
                        <th>Vehicle Type</th>
                        <th>Rate Per Km (₹)</th>
                        <th>Driver Beta</th>
                        <th>Min. Coverage</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td>Sedan</td><td>₹ 14</td><td>₹ 400</td><td>130 Km</td></tr>
                      <tr><td>SUV</td><td>₹ 20</td><td>₹ 400</td><td>130 Km</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* Outstation Taxi */}
          <div className="col-lg-6 mb-4">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h4 className="text-center text-success mb-3">🌍 Outstation Taxi Services</h4>
                <div className="table-responsive">
                  <table className="table table-bordered text-center mb-0">
                    <thead className="table-success">
                      <tr>
                        <th>Vehicle</th>
                        <th>Rate/Km (AC)</th>
                        <th>Driver Batta</th>
                        <th>One-Day (300 Km)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td>Sedan</td><td>₹ 13</td><td>₹ 400</td><td>₹ 4,300</td></tr>
                      <tr><td>SUV</td><td>₹ 18</td><td>₹ 500</td><td>₹ 5,900</td></tr>
                      <tr><td>Innova/Marrazo</td><td>₹ 19</td><td>₹ 500</td><td>₹ 6,200</td></tr>
                      <tr><td>Crysta</td><td>₹ 22</td><td>₹ 500</td><td>₹ 7,100</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing Notes */}
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-md-10 col-lg-8">
              <div
                className="card mt-4 p-4 shadow rounded-4 border-start border-4 border-primary"
                data-aos="fade-up"
              >
                <h4 className="text-primary fw-bold mb-3">
                  📌 <span className="border-bottom border-2 border-warning pb-1">Pricing Notes</span>
                </h4>

                <div className="mb-3">
                  <p className="mb-1 fw-semibold text-dark">
                    🚖 Outstation Coverage:
                    <span className="text-muted"> Includes 300 Km/day.</span>
                  </p>

                  <p className="fw-semibold text-dark mt-3 mb-2">🧾 Extra Km Charges:</p>
                  <div className="ps-3">
                    <div className="d-flex justify-content-between">
                      <span>• Mini/Sedan</span>
                      <span className="text-primary">₹ 13/km</span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span>• SUV</span>
                      <span className="text-success">₹ 18/km</span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span>• Innova</span>
                      <span className="text-danger">₹ 19/km</span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span>• Crysta</span>
                      <span className="text-warning">₹ 22/km</span>
                    </div>
                  </div>
                </div>

                <div className="mb-2 mt-3">
                  <p className="fw-semibold text-dark">
                    🏙️ Local Chennai City:
                    <span className="text-muted"> Daily limit of 150 Km. Extra charges apply beyond this.</span>
                  </p>
                </div>

                <div>
                  <p className="fw-semibold text-dark">
                    📄 Note:
                    <span className="text-muted"> Toll and permit charges are not included and will be charged additionally.</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="text-center py-5 text-white"
        style={{
          background: "linear-gradient(rgba(77, 77, 80, 0.6), rgba(0,0,50,0.6)), url('https://source.unsplash.com/1600x800/?india,temple') center/cover no-repeat",
        }}>
        <div data-aos="fade-up">
          <h2 className="mb-3">Need Help Choosing a Package?</h2>
          <p className="lead mb-4">Let our travel experts help you pick the best ride for your next trip.</p>
          <a href="/contact" className="btn btn-light btn-lg">Get In Touch</a>
        </div>
      </section>

      <Footer />
    </div>
  )
}
