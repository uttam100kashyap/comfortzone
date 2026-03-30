import HotelCard from "./HotelCard";
import "./HotelList.css";

function HotelList() {
  const hotels = [
    {
      name: "Taj Palace",
      location: "New Delhi",
      price: "₹15,000",
      rating: 4.8,
      img: "https://images.unsplash.com/photo-1542317854-48f6c0c7abf6"
    },
    {
      name: "The Oberoi",
      location: "Mumbai",
      price: "₹12,500",
      rating: 4.7,
      img: "https://images.unsplash.com/photo-1628874025417-a2c3aaee47ce"
    },
    {
      name: "ITC Grand",
      location: "Bangalore",
      price: "₹10,200",
      rating: 4.6,
      img: "https://images.unsplash.com/photo-1566073771259-6a8506099945"
    }
  ];

  return (
    <div className="hotel-list">
      {hotels.map((hotel, i) => (
        <HotelCard key={i} {...hotel} />
      ))}
    </div>
  );
}

export default HotelList;