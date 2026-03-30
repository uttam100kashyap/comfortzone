import React, { useState } from "react";
import "./BookingForm.css";

function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    guests: 1,
    checkIn: "",
    checkOut: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="booking-container">
      <div className="booking-card">
        <h2 className="title">Hotel Booking</h2>

        <div className="input-group">
          <label>Name</label>
          <input
            type="text"
            name="name"
            placeholder="John Doe"
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="example@gmail.com"
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label>Guests</label>
          <input
            type="number"
            name="guests"
            min="1"
            onChange={handleChange}
          />
        </div>

        <div className="row">
          <div className="input-group half">
            <label>Check-In</label>
            <input type="date" name="checkIn" onChange={handleChange} />
          </div>

          <div className="input-group half">
            <label>Check-Out</label>
            <input type="date" name="checkOut" onChange={handleChange} />
          </div>
        </div>

        <button className="book-btn">Book Now</button>
      </div>
    </div>
  );
}

export default BookingForm;