import React from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiMapPin } from 'react-icons/fi';
import { amenityIcons, categoryLabels, formatCurrency, getFallbackHotelImage, getStars, hotelGradients } from '../../utils/helpers';
import './HotelCard.css';

export default function HotelCard({ hotel, index = 0 }) {
  const stars = getStars(hotel.rating);
  const gradient = hotelGradients[index % hotelGradients.length];
  const hasImage = hotel.images && hotel.images.length > 0;
  const heroImage = hasImage ? hotel.images[0].url : getFallbackHotelImage(hotel, index);

  return (
    <Link to={`/hotels/${hotel._id}`} className="hotel-card">
      <div className="hotel-card-img" style={{ background: hasImage ? undefined : gradient }}>
        <img src={heroImage} alt={hotel.name} />
        <div className="hotel-card-overlay" />

        <div className="hotel-card-top">
          <span className="hotel-category-badge">{categoryLabels[hotel.category] || hotel.category}</span>
          {hotel.isFeatured && <span className="hotel-featured-badge">Featured</span>}
        </div>

        <button className="hotel-wishlist" onClick={(event) => event.preventDefault()} type="button">
          <FiHeart size={16} />
        </button>
      </div>

      <div className="hotel-card-body">
        <div className="hotel-card-location">
          <FiMapPin size={13} />
          {hotel.location.city}, {hotel.location.state}
        </div>

        <h3 className="hotel-card-name">{hotel.name}</h3>

        <div className="hotel-card-rating">
          <div className="stars">
            {stars.map((star, indexValue) => (
              <span key={indexValue} className={`star ${star === 'empty' ? 'empty' : ''}`}>
                *
              </span>
            ))}
          </div>
          <span className="rating-num">{hotel.rating > 0 ? hotel.rating.toFixed(1) : 'New'}</span>
          <span className="rating-count">({hotel.totalReviews} reviews)</span>
        </div>

        {hotel.amenities && hotel.amenities.length > 0 && (
          <div className="hotel-card-amenities">
            {hotel.amenities.slice(0, 4).map((amenity) => (
              <span key={amenity} className="amenity-chip" title={amenity}>
                {amenityIcons[amenity]} {amenity === 'wifi' ? 'WiFi' : amenity === 'pool' ? 'Pool' : amenity === 'spa' ? 'Spa' : amenity === 'breakfast' ? 'Breakfast' : amenity}
              </span>
            ))}
            {hotel.amenities.length > 4 && <span className="amenity-chip">+{hotel.amenities.length - 4}</span>}
          </div>
        )}

        <div className="hotel-card-footer">
          <div className="hotel-card-price">
            <span className="price-from">From</span>
            <span className="price-amount">{formatCurrency(hotel.pricePerNight)}</span>
            <span className="price-per">per night</span>
          </div>
          <span className="hotel-card-action">View stay</span>
        </div>
      </div>
    </Link>
  );
}
