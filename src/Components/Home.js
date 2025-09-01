import "../Components/Home.css";
import { Navbar } from './Navbar'
import { Footer } from './Footer';
import templeImg from './img/temple.jpg';
import familyImg from './img/family.jpg';
import luxuryImg from './img/Luxury.png';
import kanyakumari from './img/kanyakumari.jpg';
import brihadeeswarar from './img/brihadeeswarar.jpg';
import palani from './img/palani.jpg';
import Kanchipuram from './img/Kanchipuram.jpg';
import sri from './img/sri.jpg';
import Rameswaram from './img/Rameswaram.jpg';
import Chidambaram from './img/Chidambaram.jpg';
import meenakshi from './img/meenakshi.jpg';


export const Home = () => {
  const places = [
    { title: "Meenakshi Temple, Madurai", image: meenakshi },
    { title: "Rameswaram", image: Rameswaram },
    { title: "Kanyakumari", image: kanyakumari },
    { title: "Tanjore Big Temple", image: brihadeeswarar },
    { title: "Chidambaram Temple", image: Chidambaram },
    { title: "Kanchipuram", image: Kanchipuram },
    { title: "Palani Murugan Temple", image: palani },
    { title: "Srirangam Temple", image: sri }
  ];


  const sendBooking = (e) => {
    e.preventDefault();

    const form = e.target;
    const data = {
      name: form.name.value,
      phone: form.phone.value,
      pickup: form.pickup.value,
      destination: form.destination.value,
      datetime: form.datetime.value,
      carType: form.carType.value,
    };

    // Prepare WhatsApp message
    const message = `🚗 *New Car Booking Request* 🚗

*Name:* ${data.name}
*Phone:* ${data.phone}
*Pickup:* ${data.pickup}
*Destination:* ${data.destination}
*Date & Time:* ${data.datetime}
*Car Type:* ${data.carType}

Please confirm the booking.`;

    const encoded = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/919159044371?text=${encoded}`;
    window.open(whatsappURL, '_blank');

    form.reset(); // Clear form fields
    document.getElementById('closeModalBtn').click(); // Close modal
  };


  return (
    <div>
      <Navbar />
      {/* Slideshow Section */}
      <section className="container py-5">
        <h2 className="text-center  mb-4" style={{color:'#3dcefaff'}}>Famous Temple Destinations in Tamil Nadu</h2>
        <div id="placesCarousel" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-inner">

            {places.map((place, index) => (
              <div
                className={`carousel-item ${index === 0 ? "active" : ""}`}
                key={index}
              >
                <img
                  src={place.image}
                  className="d-block w-100 img-fluid"
                  alt={place.title}
                  style={{ height: '500px', objectFit: 'contain', backgroundColor: '#f8f9fa' }}
                />

                <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded">
                  <h5>{place.title}</h5>
                </div>
              </div>
            ))}

          </div>
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#placesCarousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#placesCarousel"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </section>

      {/* Hero Section */}
      <section
        className="text-white d-flex align-items-center justify-content-center"
        style={{
          background:
            "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url('https://source.unsplash.com/1600x800/?temple,india') center/cover no-repeat",
          height: '500px',
          textAlign: 'center',
        }}
      >
        <div>
          <h1 className="typewriter display-4 fw-bold">Your Trusted Travel Partner for Temple Journeys</h1>
          <p className="lead">
            Travel with comfort and peace of mind. Let Kaviram make your spiritual trip special.</p>
          <button
            className="btn btn-light fw-bold mt-3 px-4 py-2"
            data-bs-toggle="modal"
            data-bs-target="#bookingModal"
          >
            Book Now
          </button>
        </div>
      </section>
      {/* Booking Modal */}
      <div
        className="modal fade"
        id="bookingModal"
        tabIndex="-1"
        aria-labelledby="bookingModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content border-0 shadow-lg rounded-4 animate-scale-fade">
            <form onSubmit={sendBooking}>
              <div className="modal-header bg-primary text-white rounded-top-4">
                <h5 className="modal-title" id="bookingModalLabel">Car Booking Form</h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                ></button>
              </div>

              <div className="modal-body p-4">
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input type="text" className="form-control" id="name" placeholder="Name" required />
                      <label htmlFor="name">Full Name</label>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-floating">
                      <input type="tel" className="form-control" id="phone" placeholder="Phone" required />
                      <label htmlFor="phone">Phone Number</label>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-floating">
                      <input type="text" className="form-control" id="pickup" placeholder="Pickup Location" required />
                      <label htmlFor="pickup">Pickup Location</label>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-floating">
                      <input type="text" className="form-control" id="destination" placeholder="Destination" required />
                      <label htmlFor="destination">Destination</label>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        type="datetime-local"
                        className="form-control"
                        id="datetime"
                        placeholder="Date & Time"
                        required
                      />
                      <label htmlFor="datetime">Date & Time</label>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-floating">
                      <select className="form-select" id="carType" required>
                        <option value="">Select</option>
                        <option>Sedan</option>
                        <option>SUV</option>
                        <option>Tempo Traveller</option>
                        <option>Luxury</option>
                      </select>
                      <label htmlFor="carType">Car Type</label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="modal-footer justify-content-between px-4 py-3">
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  data-bs-dismiss="modal"
                  id="closeModalBtn"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary px-4">
                  Submit Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* Services Grid */}
      <section className="bg-light py-5">
        <div className="container text-center">
          <h2 className=" mb-4" style={{color:'#3dcefaff'}}>Our Popular Services</h2>
          <div className="row">
            {/* Service Card 1 */}
            <div className="col-md-4 mb-4">
              <div className="card border-0 shadow h-100">
                <img
                  src={templeImg}
                  alt="Temple Tours"
                  className="card-img-top"
                  style={{ height: '230px', objectFit: 'cover' }}
                />
                <div className="card-body">
                  <h5 className="fw-bold">Temple Tours</h5>
                  <p className="text-muted">Visit famous temples across South India comfortably and safely.</p>
                </div>
              </div>
            </div>

            {/* Service Card 2 */}
            <div className="col-md-4 mb-4">
              <div className="card border-0 shadow h-100">
                <img
                  src={familyImg}
                  alt="Family Trips"
                  className="card-img-top"
                  style={{ height: '230px', objectFit: 'cover' }}
                />
                <div className="card-body">
                  <h5 className="fw-bold">Family Trips</h5>
                  <p className="text-muted">Enjoy stress-free travel with your family. Spacious and clean cars.</p>
                </div>
              </div>
            </div>

            {/* Service Card 3 */}
            <div className="col-md-4 mb-4">
              <div className="card border-0 shadow h-100">
                <img
                  src={luxuryImg}
                  alt="Luxury Rides"
                  className="card-img-top"
                  style={{ height: '230px', objectFit: 'cover' }}
                />
                <div className="card-body">
                  <h5 className="fw-bold">Luxury Rides</h5>
                  <p className="text-muted">Hire premium cars for weddings, events, or VIP guests.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-white text-primary text-center py-5 border-top border-3 border-primary-subtle"
        style={{
          background: "linear-gradient(rgba(77, 77, 80, 0.6), rgba(0,0,50,0.6)), url('https://source.unsplash.com/1600x800/?india,temple') center/cover no-repeat",
        }}>
        <div className="container">
          <h2 className="mb-3 fw-bold text-light display-5">Start Your Journey with Kaviram</h2>
          <p className="lead text-light mb-4">
            Relax and enjoy your spiritual or family trip. We’ll handle everything with care and comfort.
          </p>
          <a
            href="/contact"
            className="btn btn-dark btn-lg px-5 py-3 rounded-pill fw-semibold shadow"
          >
            Get in Touch
          </a>
        </div>
      </section>



      <Footer />
    </div>
  );
};

export default Home;

