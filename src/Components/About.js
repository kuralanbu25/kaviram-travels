import { useEffect } from 'react'
import aboutImg from './img/about.jpg';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import 'aos/dist/aos.css';
import "../Components/Home.css";
import AOS from 'aos';

export const About = () => {
   useEffect(() => {
  AOS.init({
    duration: 1000,
    once: true,
  });
}, []);


  return (
     <div className="about-page">
      <Navbar />

      {/* Hero Section */}
      <section
        className="about-hero d-flex align-items-center justify-content-center text-white text-center"
        style={{
          background: "url('https://source.unsplash.com/1600x700/?travel,temple') no-repeat center center/cover",
          height: '450px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div className="bg-dark bg-opacity-50 p-5 rounded">
          <h1 className="display-4 fw-bold" data-aos="fade-down">About Kaviram Travels</h1>
          <p className="lead" data-aos="fade-up">We’re your trusted travel partner for temple visits and family trips across Tamil Nadu..</p>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-5 text-center container">
        <h2 className="text-primary mb-3" data-aos="zoom-in">Why Choose Kaviram?</h2>
        <p className="lead" data-aos="fade-up">
We offer safe, on-time, and comfortable travel — whether it’s a temple tour, a family trip, or a luxury ride.        </p>
        
      </section>

      {/* Main Content */}
      <section className="container py-5">
        <div className="row align-items-center">
          <div className="col-md-6 mb-4 mb-md-0" data-aos="fade-right">
            <img src={aboutImg} alt="About Kaviram" className="img-fluid rounded shadow" />
          </div>
          <div className="col-md-6" data-aos="fade-left">
            <h2 className="text-primary mb-3">Who We Are</h2>
            <p className="text-muted">
              Kaviram Travels is based in Tamil Nadu. We help people visit temples, go on family holidays, and enjoy special rides in clean, modern cars.
            </p>
            <p className="text-muted">
              We care about comfort, culture, and a peaceful journey — not just reaching the place.
            </p>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <div className="row">
  {[
    {
      title: 'Experienced Drivers',
      icon: '🧑‍✈️',
      desc: 'Our drivers are polite, local experts who know the routes well.',
      anim: 'fade-up'
    },
    {
      title: 'On-Time Service',
      icon: '⏱️',
      desc: 'We value your time and always reach on schedule.',
      anim: 'fade-down'
    },
    {
      title: 'Affordable Pricing',
      icon: '💰',
      desc: 'Affordable rates with no extra or hidden fees.',
      anim: 'zoom-in'
    },
    {
      title: 'Temple Tour Experts',
      icon: '🛕',
      desc: 'We know all the major temples and spiritual routes.',
      anim: 'flip-left'
    },
    {
      title: 'Luxury Rides',
      icon: '🚘',
      desc: 'Travel in AC cars that are neat and well maintained.',
      anim: 'flip-right'
    },
    {
      title: '24/7 Support',
      icon: '📞',
      desc: 'Call us any time for help before or during your trip.',
      anim: 'zoom-in-up'
    },
  ].map((item, i) => (
    <div className="col-md-4 mb-4" key={i}>
      <div className="p-4 bg-white shadow rounded h-100" data-aos={item.anim}>
        <div className="fs-1 mb-3">{item.icon}</div>
        <h5 className="fw-bold mb-2">{item.title}</h5>
        <p className="text-muted">{item.desc}</p>
      </div>
    </div>
  ))}
</div>


      {/* CTA */}
      <section className="text-center py-5  "   style={{
          background: "linear-gradient(rgba(77, 77, 80, 0.6), rgba(0,0,50,0.6)), url('https://source.unsplash.com/1600x800/?india,temple') center/cover no-repeat",
        }}>
        <h2 className="mb-3" data-aos="fade-right">Join Thousands of Happy Travelers</h2>
        <p className="lead mb-4" data-aos="fade-left">Book your cab today and enjoy premium travel experience.</p>
        <a href="/contact" className="btn btn-outline-info btn-lg" data-aos="zoom-in">Contact Us</a>
      </section>

      <Footer />
    </div>
  );
};

 