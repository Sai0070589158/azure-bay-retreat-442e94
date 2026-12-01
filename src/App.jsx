import React, { useEffect, useState } from 'react';
import { Menu as MenuIcon, X as CloseIcon, Home as HomeIcon, Bed as BedIcon, Info as InfoIcon, Image as ImageIcon, Phone as PhoneIcon } from 'lucide-react';

// Page components
function HomePage() {
  return (
    <main className="page">
      <section className="hero">
        <div className="heroOverlay" />
        <div className="heroContent">
          <h1>Azure Bay Retreat</h1>
          <p className="tagline">Experience Oceanic Elegance</p>
          <button className="cta" onClick={() => navigate('/rooms-and-suites')}>Explore Rooms</button>
        </div>
      </section>
      <section className="intro">
        <h2>Welcome to Luxury</h2>
        <p>Set on the pristine shores of Goa, Azure Bay Retreat blends modern design with coastal serenity.</p>
      </section>
      <section className="featured">
        <h2>Featured Rooms</h2>
        <div className="cardGrid">
          <RoomCard title="Ocean View Room" price="$250" img="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b" />
          <RoomCard title="Private Pool Villa" price="$480" img="https://images.unsplash.com/photo-1571896349842-33c89424de2d" />
          <RoomCard title="Deluxe Suite" price="$350" img="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b" />
        </div>
      </section>
    </main>
  );
}

function RoomsPage() {
  return (
    <main className="page">
      <h2>Rooms &amp; Suites</h2>
      <div className="cardGrid">
        <RoomCard title="Luxury Ocean View Room" price="$250/night" img="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b" description="Spacious room with private balcony overlooking the sea." />
        <RoomCard title="Private Pool Villa" price="$480/night" img="https://images.unsplash.com/photo-1571896349842-33c89424de2d" description="Exclusive villa with its own infinity pool and garden." />
        <RoomCard title="Premium Deluxe Suite" price="$350/night" img="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b" description="Elegant suite featuring a living area and sea‑view terrace." />
      </div>
    </main>
  );
}

function AboutPage() {
  return (
    <main className="page">
      <h2>About Azure Bay Retreat</h2>
      <p>Founded in 2015, our resort blends Goan heritage with contemporary luxury. We are committed to sustainable hospitality and unforgettable guest experiences.</p>
    </main>
  );
}

function GalleryPage() {
  return (
    <main className="page">
      <h2>Gallery</h2>
      <div className="galleryGrid">
        <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b" alt="Ocean view room" loading="lazy" />
        <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945" alt="Private pool villa" loading="lazy" />
        <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b" alt="Deluxe suite" loading="lazy" />
        <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945" alt="Beach at sunset" loading="lazy" />
        <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945" alt="Resort lounge" loading="lazy" />
      </div>
    </main>
  );
}

function ContactPage() {
  const [status, setStatus] = useState('');
  const handleSubmit = e => {
    e.preventDefault();
    setStatus('Message sent! We will reply shortly.');
  };
  return (
    <main className="page">
      <h2>Contact Us</h2>
      <div className="contactInfo">
        <p><strong>Address:</strong> Beach Road, Goa 403001, India</p>
        <p><strong>Phone:</strong> +91 98765 43210</p>
        <p><strong>Email:</strong> info@azurebayretreat.com</p>
      </div>
      <form className="contactForm" onSubmit={handleSubmit} noValidate>
        <input type="text" name="name" placeholder="Name" required />
        <input type="email" name="email" placeholder="Email" required />
        <input type="text" name="subject" placeholder="Subject" required />
        <textarea name="message" placeholder="Message" rows="4" required />
        <button type="submit">Send Message</button>
      </form>
      {status && <p className="successToast" role="status">{status}</p>}
    </main>
  );
}

// Reusable room card
function RoomCard({ title, price, img, description }) {
  return (
    <article className="roomCard" tabIndex="0">
      <img src={img} alt={title} loading="lazy" onError={e => { e.target.src = 'https://via.placeholder.com/400'; }} />
      <div className="cardBody">
        <h3>{title}</h3>
        {description && <p>{description}</p>}
        <p className="price">{price}</p>
        <button className="cta" onClick={() => navigate('/contact')}>Enquire</button>
      </div>
    </article>
  );
}

// Simple client‑side router using History API
function navigate(path) {
  window.history.pushState({}, '', path);
  const navEvent = new PopStateEvent('popstate');
  dispatchEvent(navEvent);
}

export default function App() {
  const [route, setRoute] = useState(window.location.pathname);

  useEffect(() => {
    const onLocationChange = () => setRoute(window.location.pathname);
    window.addEventListener('popstate', onLocationChange);
    return () => window.removeEventListener('popstate', onLocationChange);
  }, []);

  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen(!menuOpen);

  const renderPage = () => {
    switch (route) {
      case '/rooms-and-suites':
        return <RoomsPage />;
      case '/about-us':
        return <AboutPage />;
      case '/gallery':
        return <GalleryPage />;
      case '/contact':
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div className="logo" onClick={() => navigate('/')}>Azure Bay Retreat</div>
        <nav className={`nav ${menuOpen ? 'open' : ''}`} aria-label="Primary">
          <ul>
            <li><a href="/" onClick={e => { e.preventDefault(); navigate('/'); }}>Home</a></li>
            <li><a href="/rooms-and-suites" onClick={e => { e.preventDefault(); navigate('/rooms-and-suites'); }}>Rooms</a></li>
            <li><a href="/about-us" onClick={e => { e.preventDefault(); navigate('/about-us'); }}>About</a></li>
            <li><a href="/gallery" onClick={e => { e.preventDefault(); navigate('/gallery'); }}>Gallery</a></li>
            <li><a href="/contact" onClick={e => { e.preventDefault(); navigate('/contact'); }}>Contact</a></li>
          </ul>
        </nav>
        <button className="menuBtn" aria-controls="primary-navigation" aria-expanded={menuOpen} onClick={toggleMenu}>
          {menuOpen ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
        </button>
      </header>
      {renderPage()}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Azure Bay Retreat. All rights reserved.</p>
      </footer>
    </div>
  );
}
