import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import 'bootstrap/dist/css/bootstrap.min.css';
import g1 from './img/g1.jpg';
import g2 from './img/g2.webp';
import g3 from './img/g3.jpg';
import g4 from './img/g4.jpg';
import g5 from './img/g5.avif';
import g6 from './img/g6.avif';
import g7 from './img/g7.avif';
import g8 from './img/g8.jpg';
import g9 from './img/g9.webp';

export const Gallery = () => {
  // Local images stored inside public/images/gallery
  const images = [g1, g2, g3, g4, g5, g6, g7, g8, g9];

  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <section
        className="text-white d-flex align-items-center justify-content-center"
        style={{
          background:
            "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/images/gallery/car1.jpg') center/cover no-repeat",
          height: '400px',
          textAlign: 'center',
        }}
      >
        <div className="px-3">
          <h1 className="display-4 fw-bold">Gallery</h1>
          <p className="lead">Explore our fleet and travel moments</p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="container py-5">
        <h2 className="text-center text-primary fw-bold mb-4">
          Our Car Collection & Travel Moments
        </h2>
        <div className="row g-4">
          {images.map((src, index) => (
            <div className="col-6 col-md-4" key={index}>
              <div className="card border-0 shadow-sm h-100">
                <img
                  src={src}
                  alt={`Gallery ${index + 1}`}
                  className="img-fluid rounded hover-zoom"
                  style={{ objectFit: 'cover', height: '250px' }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};
