import React from "react";
import "./home.css";
import SearchBox from "../components/SearchBox";
import HotelList from "../components/HotelList";

const Home = () => {
  return (
    <div className="home-container">
      <section className="hero">
        <div className="hero-content">
          <h1>Find Your Perfect Stay</h1>
          <p>Hotels, Resorts & Luxury Rooms — Best Prices Guaranteed</p>
        </div>

        {/* Search Box */}
        <div className="search-area">
          <SearchBox />
        </div>
      </section>

      {/* Hotels */}
      <section className="hotel-section">
        <HotelList />
      </section>
    </div>
  );
};

export default Home;