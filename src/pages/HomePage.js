import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getFeaturedHotels } from '../utils/api';
import SearchBar from '../components/booking/SearchBar';
import HotelCard from '../components/hotel/HotelCard';
import { FiShield, FiStar, FiHeadphones, FiTag } from 'react-icons/fi';
import './HomePage.css';

const CITIES = [
  { name: 'Mumbai', state: 'Maharashtra', emoji: '🌊', count: '240+ hotels' },
  { name: 'Delhi', state: 'NCR', emoji: '🏛️', count: '310+ hotels' },
  { name: 'Goa', state: 'Goa', emoji: '🏖️', count: '180+ hotels' },
  { name: 'Jaipur', state: 'Rajasthan', emoji: '🏰', count: '150+ hotels' },
  { name: 'Bangalore', state: 'Karnataka', emoji: '🌿', count: '260+ hotels' },
  { name: 'Shimla', state: 'Himachal Pradesh', emoji: '🏔️', count: '95+ hotels' },
];

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [slideIndex, setSlideIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'ComfortZone Hotels — Find Your Perfect Stay';
    getFeaturedHotels()
      .then(({ data }) => setFeatured(data.hotels))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setSlideIndex(i => (i + 1) % 3), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="home-page">
      {/* ── HERO ── */}
      <section className="home-hero">
        <div className={`hero-slide hero-slide-${slideIndex}`} />
        <div className="hero-overlay" />
        <div className="hero-content container">
          <p className="hero-eyebrow">India's Smartest Hotel Booking Platform</p>
          <h1 className="hero-title">
            Find your perfect<br /><em>ComfortZone</em>
          </h1>
          <p className="hero-sub">Search from 10,000+ hotels across India, Southeast Asia and the Middle East. Best prices, guaranteed.</p>

          <div className="hero-search-wrap">
            <SearchBar />
          </div>

          <div className="hero-tags">
            {['Goa Beaches', 'Heritage Rajasthan', 'Hill Stations', 'Business Delhi', 'Luxury Mumbai'].map(tag => (
              <button key={tag} className="hero-tag-chip" onClick={() => navigate(`/hotels?city=${tag.split(' ')[1] || tag.split(' ')[0]}`)}>
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Hero stats */}
        <div className="hero-stats">
          <div className="container hero-stats-inner">
            <div className="hero-stat"><strong>10,000+</strong><span>Hotels Listed</span></div>
            <div className="hero-stat-divider" />
            <div className="hero-stat"><strong>2M+</strong><span>Happy Guests</span></div>
            <div className="hero-stat-divider" />
            <div className="hero-stat"><strong>4.8★</strong><span>Average Rating</span></div>
            <div className="hero-stat-divider" />
            <div className="hero-stat"><strong>₹0</strong><span>Booking Fee</span></div>
          </div>
        </div>

        {/* Slide dots */}
        <div className="hero-dots">
          {[0,1,2].map(i => (
            <button key={i} className={`hero-dot ${slideIndex === i ? 'active' : ''}`} onClick={() => setSlideIndex(i)} />
          ))}
        </div>
      </section>

      {/* ── FEATURED HOTELS ── */}
      <section className="home-section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <div className="section-eyebrow">Hand-picked for you</div>
              <h2 className="section-title">Featured <em>Hotels</em></h2>
            </div>
            <Link to="/hotels" className="view-all-link">View all hotels →</Link>
          </div>

          {loading ? (
            <div className="home-grid">
              {[1,2,3].map(i => <div key={i} className="hotel-card-skeleton" />)}
            </div>
          ) : featured.length > 0 ? (
            <div className="home-grid">
              {featured.map((hotel, i) => <HotelCard key={hotel._id} hotel={hotel} index={i} />)}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">🏨</div>
              <h3>No featured hotels yet</h3>
              <p>Be the first to list your hotel on ComfortZone!</p>
              <Link to="/host/list-hotel" className="btn btn-navy">List Your Hotel</Link>
            </div>
          )}
        </div>
      </section>

      {/* ── POPULAR CITIES ── */}
      <section className="home-section cities-section">
        <div className="container">
          <div className="section-eyebrow">Explore India</div>
          <h2 className="section-title">Popular <em>Destinations</em></h2>
          <div className="cities-grid">
            {CITIES.map(city => (
              <Link key={city.name} to={`/hotels?city=${city.name}`} className="city-card">
                <div className="city-emoji">{city.emoji}</div>
                <div className="city-info">
                  <strong>{city.name}</strong>
                  <span>{city.state}</span>
                  <small>{city.count}</small>
                </div>
                <div className="city-arrow">→</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY COMFORTZONE ── */}
      <section className="home-section why-section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="section-eyebrow" style={{ justifyContent: 'center' }}>Why choose us</div>
            <h2 className="section-title">The ComfortZone <em>difference</em></h2>
          </div>
          <div className="why-grid">
            <div className="why-card">
              <div className="why-icon"><FiTag size={24} /></div>
              <h3>Best Price Guarantee</h3>
              <p>We match any lower price found online. Book with confidence knowing you're always getting the best deal available.</p>
            </div>
            <div className="why-card">
              <div className="why-icon"><FiShield size={24} /></div>
              <h3>Verified Properties</h3>
              <p>Every hotel on our platform is verified and reviewed by real guests. No surprises — just genuine comfort.</p>
            </div>
            <div className="why-card">
              <div className="why-icon"><FiStar size={24} /></div>
              <h3>Curated Experiences</h3>
              <p>From budget gems to five-star luxury, our curated collection ensures quality at every price point.</p>
            </div>
            <div className="why-card">
              <div className="why-icon"><FiHeadphones size={24} /></div>
              <h3>24/7 Guest Support</h3>
              <p>Our dedicated support team is available around the clock to help you before, during and after your stay.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── LIST YOUR HOTEL CTA ── */}
      <section className="host-cta-section">
        <div className="container host-cta-inner">
          <div className="host-cta-text">
            <h2>Own a hotel or property?</h2>
            <p>Join thousands of hosts earning on ComfortZone. List your property in minutes and start receiving bookings today — completely free to list.</p>
            <div className="host-cta-points">
              <span>✓ Free to list</span>
              <span>✓ Set your own price</span>
              <span>✓ Manage bookings easily</span>
              <span>✓ Reach lakhs of travellers</span>
            </div>
          </div>
          <div className="host-cta-action">
            <div className="host-cta-card">
              <div className="hcc-icon">🏨</div>
              <h3>Start Hosting Today</h3>
              <p>It's free to list. You only pay when you earn.</p>
              <Link to="/host/list-hotel" className="btn btn-navy btn-lg btn-full">List Your Hotel →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="home-section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div className="section-eyebrow" style={{ justifyContent: 'center' }}>Guest Reviews</div>
            <h2 className="section-title">What our guests <em>say</em></h2>
          </div>
          <div className="testimonials-grid">
            {[
              { name: 'Arjun Sharma', loc: 'Goa Beach Resort', text: 'Booked through ComfortZone for our anniversary. The hotel was exactly as described — stunning views, perfect service. Will definitely use again!', rating: 5, initials: 'AS' },
              { name: 'Priya Mehta', loc: 'Heritage Hotel, Jaipur', text: 'Found an incredible heritage haveli at a price I couldn\'t believe. The booking process was seamless and check-in was smooth. Highly recommend.', rating: 5, initials: 'PM' },
              { name: 'Rahul Kapoor', loc: 'Business Hotel, Delhi', text: 'As a frequent business traveller, ComfortZone has become my go-to. Always reliable, good prices and their support team resolved a last-minute issue in minutes.', rating: 5, initials: 'RK' },
            ].map((t, i) => (
              <div key={i} className="testimonial-card">
                <div className="t-stars">{'★'.repeat(t.rating)}</div>
                <p className="t-text">"{t.text}"</p>
                <div className="t-author">
                  <div className="t-avatar">{t.initials}</div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.loc}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
