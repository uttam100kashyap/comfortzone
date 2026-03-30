import React from 'react';
import { Link } from 'react-router-dom';
import { FiMapPin, FiStar, FiHeart, FiWifi, FiDroplet } from 'react-icons/fi';
import { formatCurrency, getStars, amenityIcons, hotelGradients, categoryLabels } from '../../utils/helpers';
import './HotelCard.css';

export default function HotelCard({ hotel, index = 0 }) {
  const stars = getStars(hotel.rating);
  const gradient = hotelGradients[index % hotelGradients.length];
  const hasImage = hotel.images && hotel.images.length > 0;

  return (
    <Link to={`/hotels/${hotel._id}`} className="hotel-card">
      {/* Image */}
      <div className="hotel-card-img" style={{ background: hasImage ? undefined : gradient }}>
        {hasImage ? (
          <img src={hotel.images[0].url} alt={hotel.name} />
        ) : (
          <div className="hotel-card-img-placeholder">
            <span className="placeholder-text">{hotel.name.charAt(0)}</span>
          </div>
        )}
        <div className="hotel-card-overlay" />

        {/* Badges */}
        <div className="hotel-card-top">
          <span className="hotel-category-badge">{categoryLabels[hotel.category] || hotel.category}</span>
          {hotel.isFeatured && <span className="hotel-featured-badge">⭐ Featured</span>}
        </div>

        {/* Wishlist */}
        <button className="hotel-wishlist" onClick={(e) => e.preventDefault()}>
          <FiHeart size={16} />
        </button>
      </div>

      {/* Body */}
      <div className="hotel-card-body">
        <div className="hotel-card-location">
          <FiMapPin size={12} />
          {hotel.location.city}, {hotel.location.state}
        </div>

        <h3 className="hotel-card-name">{hotel.name}</h3>

        {/* Rating */}
        <div className="hotel-card-rating">
          <div className="stars">
            {stars.map((s, i) => (
              <span key={i} className={`star ${s === 'empty' ? 'empty' : ''}`}>★</span>
            ))}
          </div>
          <span className="rating-num">{hotel.rating > 0 ? hotel.rating.toFixed(1) : 'New'}</span>
          <span className="rating-count">({hotel.totalReviews} reviews)</span>
        </div>

        {/* Amenities */}
        {hotel.amenities && hotel.amenities.length > 0 && (
          <div className="hotel-card-amenities">
            {hotel.amenities.slice(0, 4).map(a => (
              <span key={a} className="amenity-chip" title={a}>
                {amenityIcons[a]} {a === 'wifi' ? 'WiFi' : a === 'pool' ? 'Pool' : a === 'spa' ? 'Spa' : a === 'breakfast' ? 'Breakfast' : ''}
              </span>
            ))}
            {hotel.amenities.length > 4 && (
              <span className="amenity-chip">+{hotel.amenities.length - 4}</span>
            )}
          </div>
        )}

        {/* Price */}
        <div className="hotel-card-footer">
          <div className="hotel-card-price">
            <span className="price-from">From</span>
            <span className="price-amount">{formatCurrency(hotel.pricePerNight)}</span>
            <span className="price-per">/ night</span>
          </div>
          <button className="btn btn-navy btn-sm" onClick={(e) => e.preventDefault()}>
            View →
          </button>
        </div>
      </div>
    </Link>
  );
}
