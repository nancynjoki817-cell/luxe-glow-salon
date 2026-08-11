import "./App.css";
import heroImage from "./assets/images/hero-salon.png";
import hairStylingImage from "./assets/images/hair-styling.png";
import braidingImage from "./assets/images/braiding.png";
import nailsImage from "./assets/images/nails.png";
import makeupImage from "./assets/images/makeup.png";
import beautyImage from "./assets/images/beauty.png";
import salonImage from "./assets/images/salon-interior.png";



function App() {
  return (
    <div className="app">
      {/* Navigation */}
      <header className="navbar">
        <div className="logo">LUXE <span>GLOW</span></div>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#booking" className="nav-button">
          Book Now
        </a>
      </header>

      {/* Hero */}
      <section
        className="hero"
        id="home"
        style={{
          backgroundImage: `url(${salonImage})`,
        }}
      >
        <div className="hero-content">
          <p className="eyebrow">BEAUTY • STYLE • CONFIDENCE</p>

          <h1>
            Your beauty,
            <br />
            <span>our passion.</span>
          </h1>

          <p className="hero-text">
            Discover professional beauty services designed to make you
            look and feel your best.
          </p>

          <div className="hero-buttons">
            <a href="#booking" className="primary-button">
              Book Appointment
            </a>

            <a href="#services" className="secondary-button">
              Explore Services
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="about section" id="about">
        <div className="about-image">
          <img src={salonImage} alt="Salon interior at Luxe Glow Salon" />
        </div>

        <div className="about-content">
          <p className="eyebrow">ABOUT US</p>

          <h2>Where beauty meets confidence.</h2>

          <p>
            At Luxe Glow Salon, we believe beauty is about more than
            appearance. Our goal is to create a relaxing experience while
            helping every client feel confident and beautiful.
          </p>

          <p>
            Our team provides professional hair, beauty and styling services
            using quality products and modern techniques.
          </p>

          <a href="#booking" className="primary-button">
            Book Your Visit
          </a>
        </div>
      </section>

      {/* Services */}
      <section className="services section" id="services">
        <div className="section-heading">
          <p className="eyebrow">OUR SERVICES</p>
          <h2>Beauty services made for you.</h2>
          <p>
            Choose from our range of professional beauty services.
          </p>
        </div>

        <div className="service-grid">
          <div className="service-card">
            <div className="service-icon">✂</div>
            <h3>Hair Styling</h3>
            <p>
              Professional cuts, styling, braiding and treatments.
            </p>
            <span>From KSh 500</span>
          </div>

          <div className="service-card">
            <div className="service-icon">♡</div>
            <h3>Nails</h3>
            <p>
              Manicure, pedicure and beautiful nail designs.
            </p>
            <span>From KSh 800</span>
          </div>

          <div className="service-card">
            <div className="service-icon">✦</div>
            <h3>Makeup</h3>
            <p>
              Professional makeup for events, photoshoots and occasions.
            </p>
            <span>From KSh 1,500</span>
          </div>

          <div className="service-card">
            <div className="service-icon">◌</div>
            <h3>Beauty Treatments</h3>
            <p>
              Relaxing beauty treatments designed for your needs.
            </p>
            <span>From KSh 1,000</span>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="gallery section" id="gallery">
        <div className="section-heading">
          <p className="eyebrow">OUR WORK</p>
          <h2>See the Luxe Glow experience.</h2>
        </div>

        <div className="gallery-grid">
  <div className="gallery-item">
    <img src={hairStylingImage} alt="Hair styling at Luxe Glow Salon" />
    <span>Hair Styling</span>
  </div>

  <div className="gallery-item">
  <img
    src={braidingImage}
    alt="Braiding with Darling hair extensions at Luxe Glow Salon"
  />
  <span>Braiding</span>
</div>
  <div className="gallery-item">
  <img
    src={nailsImage}
    alt="Nails at Luxe Glow Salon"
  />
  <span>Nails</span>
</div>
  <div className="gallery-item">
  <img
    src={makeupImage}
    alt="Makeup at Luxe Glow Salon"
  />
  <span>Makeup</span>
</div>
  <div className="gallery-item">
  <img
    src={beautyImage}
    alt="Beauty treatments at Luxe Glow Salon"
  />
  <span>Beauty</span>
</div>
  <div className="gallery-item">
  <img
    src={salonImage}
    alt="Our salon at Luxe Glow Salon"
  />
  <span>Our Salon</span>
</div>
</div>
      </section>

      {/* Booking */}
      <section className="booking section" id="booking">
        <div className="booking-content">
          <p className="eyebrow">BOOK AN APPOINTMENT</p>

          <h2>Ready for your glow?</h2>

          <p>
            Fill in your details and we'll get back to you to confirm
            your appointment.
          </p>

          <form>
            <input type="text" placeholder="Your name" />
            <input type="tel" placeholder="Phone number" />

            <select>
              <option>Select a service</option>
              <option>Hair Styling</option>
              <option>Nails</option>
              <option>Makeup</option>
              <option>Beauty Treatments</option>
            </select>

            <input type="date" />

            <textarea
              placeholder="Additional message"
              rows="4"
            ></textarea>

            <button type="submit" className="primary-button">
              Request Appointment
            </button>
          </form>
        </div>
      </section>

      {/* Contact */}
      <section className="contact section" id="contact">
        <div>
          <p className="eyebrow">GET IN TOUCH</p>
          <h2>Let's make you glow.</h2>
        </div>

        <div className="contact-details">
          <p><strong>Phone:</strong> +254 700 000 000</p>
          <p><strong>WhatsApp:</strong> +254 700 000 000</p>
          <p><strong>Location:</strong> Nairobi, Kenya</p>
          <p><strong>Opening:</strong> Mon–Sat, 9:00 AM–7:00 PM</p>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="logo">LUXE <span>GLOW</span></div>

        <p>
          © 2026 Luxe Glow Salon. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;