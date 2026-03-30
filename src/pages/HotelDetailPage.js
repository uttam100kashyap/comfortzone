import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getHotelById, addReview, saveHotel } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { FiMapPin, FiStar, FiHeart, FiCheck, FiClock, FiUser, FiCalendar } from 'react-icons/fi';
import { formatCurrency, formatDate, calcNights, amenityLabels, amenityIcons, getStars, hotelGradients, categoryLabels } from '../utils/helpers';
import toast from 'react-hot-toast';
import './HotelDetailPage.css';

export default function HotelDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, setShowLogin } = useAuth();

  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);

  // Booking state
  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);

  // Review state
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewLoading, setReviewLoading] = useState(false);

  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    getHotelById(id)
      .then(({ data }) => { setHotel(data.hotel); document.title = `${data.hotel.name} — ComfortZone`; })
      .catch(() => navigate('/hotels'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="page-loader" style={{ paddingTop: 110 }}><div className="spinner" /><p>Loading hotel details…</p></div>;
  if (!hotel) return null;

  const nights = calcNights(checkIn, checkOut);
  const subtotal = hotel.pricePerNight * nights * rooms;
  const taxes = Math.round(subtotal * 0.18);
  const total = subtotal + taxes;
  const stars = getStars(hotel.rating);
  const gradient = hotelGradients[0];

  const handleBook = () => {
    if (!isAuthenticated) { setShowLogin(true); return; }
    if (!checkIn || !checkOut) { toast.error('Please select check-in and check-out dates'); return; }
    navigate(`/booking/${hotel._id}`, { state: { checkIn, checkOut, guests, rooms, hotel } });
  };

  const handleReview = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) { setShowLogin(true); return; }
    setReviewLoading(true);
    try {
      const { data } = await addReview(id, { rating: reviewRating, comment: reviewComment });
      setHotel(data.hotel);
      setReviewComment('');
      toast.success('Review submitted!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setReviewLoading(false);
    }
  };

  return (
    <div className="hotel-detail-page">
      {/* Breadcrumb */}
      <div className="detail-breadcrumb">
        <div className="container breadcrumb-inner">
          <Link to="/">Home</Link> / <Link to="/hotels">Hotels</Link> / <Link to={`/hotels?city=${hotel.location.city}`}>{hotel.location.city}</Link> / <span>{hotel.name}</span>
        </div>
      </div>

      {/* Gallery */}
      <div className="detail-gallery">
        <div className="gallery-main" style={{ background: hotel.images?.length ? undefined : gradient }}>
          {hotel.images?.length > 0 ? (
            <img src={hotel.images[activeImg]?.url} alt={hotel.name} />
          ) : (
            <div className="gallery-placeholder"><span>{hotel.name.charAt(0)}</span></div>
          )}
        </div>
        {hotel.images?.length > 1 && (
          <div className="gallery-thumbs">
            {hotel.images.slice(0, 4).map((img, i) => (
              <div key={i} className={`gallery-thumb ${activeImg === i ? 'active' : ''}`} onClick={() => setActiveImg(i)}>
                <img src={img.url} alt="" />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Body */}
      <div className="container detail-body">
        {/* Left */}
        <div className="detail-left">
          {/* Header */}
          <div className="detail-header">
            <div>
              <div className="detail-category">{categoryLabels[hotel.category]}</div>
              <h1 className="detail-name">{hotel.name}</h1>
              <div className="detail-location"><FiMapPin size={14} /> {hotel.location.address}, {hotel.location.city}, {hotel.location.state}</div>
            </div>
            <div className="detail-rating-block">
              <div className="detail-rating-num">{hotel.rating > 0 ? hotel.rating.toFixed(1) : '—'}</div>
              <div className="stars">{stars.map((s, i) => <span key={i} className={`star ${s === 'empty' ? 'empty' : ''}`}>★</span>)}</div>
              <div className="detail-review-count">{hotel.totalReviews} reviews</div>
            </div>
          </div>

          <div className="divider" />

          {/* About */}
          <div className="detail-section">
            <h2 className="detail-section-title">About this property</h2>
            <p className="detail-desc">{hotel.description}</p>
          </div>

          <div className="divider" />

          {/* Amenities */}
          <div className="detail-section">
            <h2 className="detail-section-title">Amenities</h2>
            <div className="amenities-grid-detail">
              {hotel.amenities?.map(a => (
                <div key={a} className="amenity-item">
                  <FiCheck size={14} className="amenity-check" />
                  <span>{amenityIcons[a]} {amenityLabels[a] || a}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="divider" />

          {/* Policies */}
          <div className="detail-section">
            <h2 className="detail-section-title">Policies</h2>
            <div className="policies-grid">
              <div className="policy-item"><FiClock size={14} /> <strong>Check-in:</strong> {hotel.checkInTime}</div>
              <div className="policy-item"><FiClock size={14} /> <strong>Check-out:</strong> {hotel.checkOutTime}</div>
              <div className="policy-item"><FiUser size={14} /> <strong>Max guests:</strong> {hotel.maxGuests}</div>
              <div className="policy-item"><FiCheck size={14} /> <strong>Cancellation:</strong> {hotel.policies?.cancellation || 'Moderate'}</div>
              <div className="policy-item">{hotel.policies?.smoking ? '✓' : '✗'} <strong>Smoking allowed</strong></div>
              <div className="policy-item">{hotel.policies?.pets ? '✓' : '✗'} <strong>Pets allowed</strong></div>
            </div>
          </div>

          <div className="divider" />

          {/* Reviews */}
          <div className="detail-section">
            <h2 className="detail-section-title">Guest Reviews ({hotel.totalReviews})</h2>

            {hotel.reviews?.length > 0 ? (
              <div className="reviews-list">
                {hotel.reviews.slice(0, 5).map((r, i) => (
                  <div key={i} className="review-card">
                    <div className="review-header">
                      <div className="review-avatar">{r.name?.charAt(0) || 'G'}</div>
                      <div>
                        <div className="review-name">{r.name || 'Guest'}</div>
                        <div className="review-date">{formatDate(r.createdAt)}</div>
                      </div>
                      <div className="review-rating">{'★'.repeat(r.rating)}</div>
                    </div>
                    <p className="review-text">{r.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-reviews">No reviews yet. Be the first to review!</p>
            )}

            {/* Add review form */}
            <div className="add-review-form">
              <h3>Write a Review</h3>
              <form onSubmit={handleReview}>
                <div className="form-group">
                  <label className="form-label">Your Rating</label>
                  <div className="star-select">
                    {[1,2,3,4,5].map(n => (
                      <button key={n} type="button" className={`star-btn ${n <= reviewRating ? 'active' : ''}`} onClick={() => setReviewRating(n)}>★</button>
                    ))}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Your Review</label>
                  <textarea className="form-input" rows={4} placeholder="Tell other travellers about your experience…"
                    value={reviewComment} onChange={e => setReviewComment(e.target.value)} required />
                </div>
                <button type="submit" className="btn btn-navy" disabled={reviewLoading}>
                  {reviewLoading ? 'Submitting…' : 'Submit Review'}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Right — Booking Widget */}
        <div className="detail-right">
          <div className="booking-widget">
            <div className="bw-header">
              <div>
                <span className="bw-price">{formatCurrency(hotel.pricePerNight)}</span>
                <span className="bw-per"> / night</span>
              </div>
              <div className="bw-rating">
                <span className="star">★</span> {hotel.rating > 0 ? hotel.rating.toFixed(1) : 'New'}
              </div>
            </div>

            <div className="bw-dates">
              <div className="bw-date-field">
                <label><FiCalendar size={11} /> CHECK IN</label>
                <DatePicker selected={checkIn} onChange={d => { setCheckIn(d); if (checkOut && d >= checkOut) setCheckOut(null); }}
                  minDate={new Date()} placeholderText="Select date" className="bw-date-input" dateFormat="dd MMM yyyy" />
              </div>
              <div className="bw-date-divider" />
              <div className="bw-date-field">
                <label><FiCalendar size={11} /> CHECK OUT</label>
                <DatePicker selected={checkOut} onChange={d => setCheckOut(d)}
                  minDate={checkIn ? new Date(checkIn.getTime() + 86400000) : new Date()} placeholderText="Select date" className="bw-date-input" dateFormat="dd MMM yyyy" />
              </div>
            </div>

            <div className="bw-guests-row">
              <div className="bw-guest-ctrl">
                <label>Guests</label>
                <div className="qty-ctrl">
                  <button type="button" onClick={() => setGuests(Math.max(1, guests - 1))}>−</button>
                  <span>{guests}</span>
                  <button type="button" onClick={() => setGuests(Math.min(hotel.maxGuests, guests + 1))}>+</button>
                </div>
              </div>
              <div className="bw-guest-ctrl">
                <label>Rooms</label>
                <div className="qty-ctrl">
                  <button type="button" onClick={() => setRooms(Math.max(1, rooms - 1))}>−</button>
                  <span>{rooms}</span>
                  <button type="button" onClick={() => setRooms(Math.min(5, rooms + 1))}>+</button>
                </div>
              </div>
            </div>

            {nights > 0 && (
              <div className="bw-breakdown">
                <div className="bw-line">
                  <span>{formatCurrency(hotel.pricePerNight)} × {nights} night{nights > 1 ? 's' : ''} × {rooms} room{rooms > 1 ? 's' : ''}</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="bw-line">
                  <span>Taxes & fees (18% GST)</span>
                  <span>{formatCurrency(taxes)}</span>
                </div>
                <div className="bw-line bw-total">
                  <strong>Total</strong>
                  <strong>{formatCurrency(total)}</strong>
                </div>
              </div>
            )}

            <button className="btn btn-navy btn-lg btn-full" onClick={handleBook}>
              {isAuthenticated ? 'Reserve Now' : 'Sign In to Book'}
            </button>

            <p className="bw-note">You won't be charged yet · Free cancellation available</p>

            <div className="bw-trust">
              <div className="bw-trust-item"><FiCheck size={13} /> Best price guaranteed</div>
              <div className="bw-trust-item"><FiCheck size={13} /> No hidden fees</div>
              <div className="bw-trust-item"><FiCheck size={13} /> Secure booking</div>
            </div>
          </div>

          {/* Host info */}
          {hotel.host && (
            <div className="host-card">
              <div className="host-avatar">{hotel.host.name?.charAt(0) || 'H'}</div>
              <div>
                <div className="host-label">Hosted by</div>
                <div className="host-name">{hotel.host.name}</div>
                <div className="host-since">Member since {new Date(hotel.host.createdAt).getFullYear()}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
