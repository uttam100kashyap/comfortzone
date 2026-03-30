import React, { useState } from "react";
import BookingForm from "../components/BookingForm";
import HotelCard from "../components/HotelCard";

function Hotels() {
  const [hotels, setHotels] = useState([
    { name: "Luxury Hotel", location: "New York", price: 250, image: "https://images.unsplash.com/photo-1560347876-aeef00ee58a1" },
    { name: "Beach Resort", location: "Goa", price: 180, image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092" },
    { name: "City Hotel", location: "Delhi", price: 150, image: "https://images.unsplash.com/photo-1576675785762-b1c0a96f18e0" }
  ]);

  const handleSearch = (form) => {
    // For now we just filter by location
    const filtered = hotels.filter(h => h.location.toLowerCase().includes(form.location.toLowerCase()));
    setHotels(filtered);
  };

  return (
    <div>
      <h1>Hotels</h1>
      <BookingForm onSearch={handleSearch} />
      <div className="hotel-grid">
        {hotels.map((hotel, index) => <HotelCard key={index} hotel={hotel} />)}
      </div>
    </div>
  );
}

export default Hotels;