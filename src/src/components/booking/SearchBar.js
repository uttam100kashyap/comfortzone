import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { FiMapPin, FiCalendar, FiUsers, FiSearch } from 'react-icons/fi';
import './SearchBar.css';

const POPULAR_CITIES = ['Mumbai', 'Delhi', 'Goa', 'Jaipur', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Udaipur', 'Shimla'];

export default function SearchBar({ compact = false }) {
  const navigate = useNavigate();
  const [city, setCity] = useState('');
  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filtered = city ? POPULAR_CITIES.filter(c => c.toLowerCase().includes(city.toLowerCase())) : POPULAR_CITIES;

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (city) params.set('city', city);
    if (checkIn) params.set('checkIn', checkIn.toISOString());
    if (checkOut) params.set('checkOut', checkOut.toISOString());
    params.set('guests', guests);
    params.set('rooms', rooms);
    navigate(`/hotels?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSearch} className={`search-bar ${compact ? 'search-bar-compact' : ''}`}>
      {/* City */}
      <div className="search-field search-city" style={{ position: 'relative' }}>
        <label className="search-label"><FiMapPin size={12} /> Destination</label>
        <input
          type="text"
          className="search-input"
          placeholder="City or hotel name"
          value={city}
          onChange={e => { setCity(e.target.value); setShowSuggestions(true); }}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
          autoComplete="off"
        />
        {showSuggestions && filtered.length > 0 && (
          <div className="city-suggestions">
            {filtered.map(c => (
              <div key={c} className="city-suggestion" onMouseDown={() => { setCity(c); setShowSuggestions(false); }}>
                <FiMapPin size={12} /> {c}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="search-divider" />

      {/* Check In */}
      <div className="search-field">
        <label className="search-label"><FiCalendar size={12} /> Check In</label>
        <DatePicker
          selected={checkIn}
          onChange={date => { setCheckIn(date); if (!checkOut || date >= checkOut) setCheckOut(null); }}
          minDate={new Date()}
          placeholderText="Select date"
          className="search-input"
          dateFormat="dd MMM yyyy"
        />
      </div>

      <div className="search-divider" />

      {/* Check Out */}
      <div className="search-field">
        <label className="search-label"><FiCalendar size={12} /> Check Out</label>
        <DatePicker
          selected={checkOut}
          onChange={date => setCheckOut(date)}
          minDate={checkIn ? new Date(checkIn.getTime() + 86400000) : new Date()}
          placeholderText="Select date"
          className="search-input"
          dateFormat="dd MMM yyyy"
        />
      </div>

      <div className="search-divider" />

      {/* Guests */}
      <div className="search-field search-guests">
        <label className="search-label"><FiUsers size={12} /> Guests & Rooms</label>
        <div className="guests-display">
          <span>{guests} Guest{guests > 1 ? 's' : ''} · {rooms} Room{rooms > 1 ? 's' : ''}</span>
          <div className="guests-controls">
            <div className="guest-row">
              <span>Guests</span>
              <div className="qty-ctrl">
                <button type="button" onClick={() => setGuests(Math.max(1, guests - 1))}>−</button>
                <span>{guests}</span>
                <button type="button" onClick={() => setGuests(Math.min(10, guests + 1))}>+</button>
              </div>
            </div>
            <div className="guest-row">
              <span>Rooms</span>
              <div className="qty-ctrl">
                <button type="button" onClick={() => setRooms(Math.max(1, rooms - 1))}>−</button>
                <span>{rooms}</span>
                <button type="button" onClick={() => setRooms(Math.min(5, rooms + 1))}>+</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Submit */}
      <button type="submit" className="search-submit">
        <FiSearch size={18} />
        {!compact && <span>Search</span>}
      </button>
    </form>
  );
}
