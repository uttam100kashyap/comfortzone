import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FiArrowRight,
  FiCamera,
  FiCompass,
  FiHeadphones,
  FiMapPin,
  FiPlayCircle,
  FiShield,
  FiStar,
  FiSun,
  FiTag
} from 'react-icons/fi';
import { getFeaturedHotels } from '../utils/api';
import SearchBar from '../components/booking/SearchBar';
import HotelCard from '../components/hotel/HotelCard';
import './HomePage.css';

const HERO_SCENES = [
  {
    label: 'Coastal escapes',
    title: 'Boutique stays with a view worth waking up for.',
    subtitle:
      'From sea-facing villas to city rooftop suites, ComfortZone helps travelers book places that feel memorable before check-in even starts.',
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80',
    stats: ['Ocean decks', 'Private breakfasts', 'Late checkout']
  },
  {
    label: 'Heritage weekends',
    title: 'Find stays that feel cinematic, warm, and quietly luxurious.',
    subtitle:
      'Explore restored havelis, design-forward retreats, and polished business hotels across India with a richer visual booking experience.',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80',
    stats: ['Curated hosts', 'Verified reviews', 'Flexible dates']
  },
  {
    label: 'Mountain retreats',
    title: 'Plan the next getaway with photos, rhythm, and a little atmosphere.',
    subtitle:
      'We pair trusted listings with a more immersive browsing flow so guests can feel the mood of the stay before they book.',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80',
    stats: ['Hill escapes', 'Work-friendly stays', 'No booking fee']
  }
];

const DESTINATIONS = [
  {
    name: 'Goa',
    region: 'Golden hour beach stays',
    count: '180+ properties',
    photo:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Jaipur',
    region: 'Courtyards and heritage suites',
    count: '150+ properties',
    photo:
      'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Mumbai',
    region: 'Skyline hotels and weekend luxury',
    count: '240+ properties',
    photo:
      'https://images.unsplash.com/photo-1526481280695-3c4691d5e3a8?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Shimla',
    region: 'Pine air and hillside mornings',
    count: '95+ properties',
    photo:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80'
  }
];

const MOMENTS = [
  {
    title: 'Sunrise check-ins',
    text: 'Photo-led discovery for romantic weekends, quiet workcations, and long family holidays.',
    icon: FiSun,
    photo:
      'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Reel-worthy corners',
    text: 'A small animated hero reel adds movement without making the experience feel noisy or heavy.',
    icon: FiPlayCircle,
    photo:
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Curated local color',
    text: 'Warm greens, sand tones, and copper accents give the brand a calmer boutique travel personality.',
    icon: FiCamera,
    photo:
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80'
  }
];

const TESTIMONIALS = [
  {
    name: 'Arjun Sharma',
    location: 'Goa Beach Resort',
    text:
      'The photos felt aspirational without being fake, and the booking flow stayed quick. It now feels much closer to a premium travel brand.',
    initials: 'AS'
  },
  {
    name: 'Priya Mehta',
    location: 'Jaipur Heritage Stay',
    text:
      'The new landing page makes each destination feel distinct. It is easier to browse and a lot more convincing for first-time guests.',
    initials: 'PM'
  },
  {
    name: 'Rahul Kapoor',
    location: 'Delhi Business Hotel',
    text:
      'The UI has more personality now. The visual hierarchy is clearer, and the homepage tells a much better story before you even search.',
    initials: 'RK'
  }
];

const TRUST_ITEMS = [
  { icon: FiTag, title: 'Best price promise', text: 'Clear rates, fast comparison, no surprise booking fee.' },
  { icon: FiShield, title: 'Verified properties', text: 'Listings built around trust, review history, and responsive hosts.' },
  { icon: FiStar, title: 'Curated stay quality', text: 'A stronger visual layer for the hotels people actually want to share.' },
  { icon: FiHeadphones, title: 'Human support', text: 'Practical help before check-in, during the stay, and after checkout.' }
];

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [slideIndex, setSlideIndex] = useState(0);
  const navigate = useNavigate();
  const activeScene = HERO_SCENES[slideIndex];

  useEffect(() => {
    document.title = 'ComfortZone Hotels - Boutique stays made memorable';
    getFeaturedHotels()
      .then(({ data }) => setFeatured(data.hotels || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setSlideIndex((index) => (index + 1) % HERO_SCENES.length), 5500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="home-page">
      <section className="home-hero">
        <div
          className="hero-backdrop"
          style={{
            backgroundImage: `linear-gradient(115deg, rgba(15, 34, 27, 0.92), rgba(15, 34, 27, 0.56)), url(${activeScene.image})`
          }}
        />
        <div className="hero-grain" />
        <div className="container hero-shell">
          <div className="hero-copy">
            <div className="hero-badge">
              <FiCompass size={14} />
              <span>{activeScene.label}</span>
            </div>
            <h1 className="hero-title">{activeScene.title}</h1>
            <p className="hero-sub">{activeScene.subtitle}</p>

            <div className="hero-search-wrap">
              <SearchBar />
            </div>

            <div className="hero-tags">
              {['Goa', 'Jaipur', 'Mumbai', 'Shimla', 'Delhi'].map((city) => (
                <button
                  key={city}
                  className="hero-tag-chip"
                  onClick={() => navigate(`/hotels?city=${city}`)}
                >
                  {city}
                </button>
              ))}
            </div>

            <div className="hero-inline-stats">
              {activeScene.stats.map((stat) => (
                <span key={stat}>{stat}</span>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-reel">
              <div className="hero-reel-header">
                <span>ComfortZone stay reel</span>
                <FiPlayCircle size={18} />
              </div>
              <div className="hero-reel-cards">
                {HERO_SCENES.map((scene, index) => (
                  <button
                    key={scene.label}
                    type="button"
                    className={`hero-reel-card ${index === slideIndex ? 'active' : ''}`}
                    onClick={() => setSlideIndex(index)}
                    style={{
                      backgroundImage: `linear-gradient(180deg, rgba(8, 20, 16, 0.05), rgba(8, 20, 16, 0.7)), url(${scene.image})`
                    }}
                  >
                    <span>{scene.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="hero-floating-card hero-floating-card-primary">
              <p>Trending this week</p>
              <strong>Sea-facing suites in Goa are booking fastest.</strong>
            </div>

            <div className="hero-floating-card hero-floating-card-secondary">
              <FiMapPin size={15} />
              <div>
                <span>Popular search</span>
                <strong>Jaipur heritage stays</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="container hero-footer">
          <div className="hero-stat">
            <strong>10,000+</strong>
            <span>Hotels listed</span>
          </div>
          <div className="hero-stat">
            <strong>2M+</strong>
            <span>Guests served</span>
          </div>
          <div className="hero-stat">
            <strong>4.8/5</strong>
            <span>Average stay rating</span>
          </div>
          <div className="hero-progress">
            {HERO_SCENES.map((scene, index) => (
              <button
                key={scene.label}
                type="button"
                className={`hero-progress-dot ${index === slideIndex ? 'active' : ''}`}
                onClick={() => setSlideIndex(index)}
              >
                <span />
                {scene.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section moments-section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <div className="section-eyebrow">Visual refresh</div>
              <h2 className="section-title">A homepage with more atmosphere and motion.</h2>
            </div>
          </div>
          <div className="moments-grid">
            {MOMENTS.map((moment) => {
              const Icon = moment.icon;
              return (
                <article key={moment.title} className="moment-card">
                  <div
                    className="moment-photo"
                    style={{
                      backgroundImage: `linear-gradient(180deg, rgba(15, 34, 27, 0.04), rgba(15, 34, 27, 0.55)), url(${moment.photo})`
                    }}
                  >
                    <div className="moment-icon">
                      <Icon size={18} />
                    </div>
                  </div>
                  <div className="moment-content">
                    <h3>{moment.title}</h3>
                    <p>{moment.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <div className="section-eyebrow">Hand-picked stays</div>
              <h2 className="section-title">Featured hotels that feel ready to book.</h2>
            </div>
            <Link to="/hotels" className="view-all-link">
              Explore all stays <FiArrowRight size={15} />
            </Link>
          </div>

          {loading ? (
            <div className="home-grid">
              {[1, 2, 3].map((item) => (
                <div key={item} className="hotel-card-skeleton" />
              ))}
            </div>
          ) : featured.length > 0 ? (
            <div className="home-grid">
              {featured.map((hotel, index) => (
                <HotelCard key={hotel._id} hotel={hotel} index={index} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state-copy">
                <h3>No featured hotels yet</h3>
                <p>Add your first highlighted property and the refreshed homepage will showcase it here.</p>
              </div>
              <Link to="/host/list-hotel" className="btn btn-primary">
                List your hotel
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="home-section destination-section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <div className="section-eyebrow">Popular destinations</div>
              <h2 className="section-title">City cards now sell the feeling, not just the filter.</h2>
            </div>
          </div>
          <div className="destination-grid">
            {DESTINATIONS.map((city) => (
              <Link
                key={city.name}
                to={`/hotels?city=${city.name}`}
                className="destination-card"
                style={{
                  backgroundImage: `linear-gradient(180deg, rgba(10, 22, 18, 0.1), rgba(10, 22, 18, 0.78)), url(${city.photo})`
                }}
              >
                <span className="destination-region">{city.region}</span>
                <h3>{city.name}</h3>
                <div className="destination-meta">
                  <span>{city.count}</span>
                  <span className="destination-arrow">Browse</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section why-section">
        <div className="container">
          <div className="why-layout">
            <div className="why-copy">
              <div className="section-eyebrow">Why ComfortZone</div>
              <h2 className="section-title">A richer boutique-travel look with the same working backend.</h2>
              <p>
                This refresh keeps your booking flow familiar while making the product feel more premium, more modern,
                and more ready to share on GitHub or with future users.
              </p>
            </div>
            <div className="why-grid">
              {TRUST_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className="why-card">
                    <div className="why-icon">
                      <Icon size={20} />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="host-cta-section">
        <div className="container host-cta-inner">
          <div className="host-cta-copy">
            <div className="section-eyebrow">For hosts</div>
            <h2>List your property in a storefront that now feels worth browsing.</h2>
            <p>
              Better visuals help guests trust the listing faster. Add your hotel, upload strong photos, and let the
              refreshed layout do more of the selling.
            </p>
            <div className="host-cta-points">
              <span>Free to list</span>
              <span>Set your own pricing</span>
              <span>Manage bookings easily</span>
              <span>Reach more guests</span>
            </div>
          </div>
          <div className="host-cta-card">
            <span className="host-cta-label">New host spotlight</span>
            <h3>Design-forward pages convert better when the photos are strong.</h3>
            <p>Start with a clean cover image, short description, and your nightly price.</p>
            <Link to="/host/list-hotel" className="btn btn-primary btn-lg">
              Start hosting
            </Link>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="container">
          <div className="section-header-row testimonials-header">
            <div>
              <div className="section-eyebrow">Guest feedback</div>
              <h2 className="section-title">A calmer color system and stronger first impression.</h2>
            </div>
          </div>
          <div className="testimonials-grid">
            {TESTIMONIALS.map((testimonial) => (
              <article key={testimonial.name} className="testimonial-card">
                <div className="t-stars">Five-star feel</div>
                <p className="t-text">"{testimonial.text}"</p>
                <div className="t-author">
                  <div className="t-avatar">{testimonial.initials}</div>
                  <div>
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.location}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
