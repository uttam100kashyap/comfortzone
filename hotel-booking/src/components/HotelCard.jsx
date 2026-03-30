import "./HotelCard.css";

function HotelCard({ name, location, price, rating, img }) {
  return (
    <div className="hotel-card">
      <img src={img} alt="hotel" />

      <div className="card-body">
        <h3>{name}</h3>
        <p>{location}</p>

        <div className="price-rating">
          <span className="price">{price}</span>
          <span className="rating">⭐ {rating}</span>
        </div>

        <button className="book-btn">Book Now</button>
      </div>
    </div>
  );
}

export default HotelCard;