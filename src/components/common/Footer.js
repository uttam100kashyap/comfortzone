import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="footer-logo-icon">CZ</div>
              <div>
                <strong>ComfortZone</strong>
                <span>Hotels & Resorts</span>
              </div>
            </div>
            <p>India's premier hotel discovery and booking platform. Find, compare and book from thousands of hotels across India, Southeast Asia and the Middle East.</p>
            <div className="footer-badges">
              <span className="f-badge">🏆 Best Travel Platform 2024</span>
              <span className="f-badge">⭐ 4.8/5 Rating</span>
            </div>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              <li><Link to="/hotels">All Hotels</Link></li>
              <li><Link to="/hotels?category=luxury">Luxury Hotels</Link></li>
              <li><Link to="/hotels?category=resort">Resorts</Link></li>
              <li><Link to="/hotels?category=boutique">Boutique Hotels</Link></li>
              <li><Link to="/hotels?category=budget">Budget Stays</Link></li>
              <li><Link to="/hotels?category=heritage">Heritage Hotels</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Popular Cities</h4>
            <ul>
              <li><Link to="/hotels?city=Mumbai">Mumbai</Link></li>
              <li><Link to="/hotels?city=Delhi">New Delhi</Link></li>
              <li><Link to="/hotels?city=Goa">Goa</Link></li>
              <li><Link to="/hotels?city=Jaipur">Jaipur</Link></li>
              <li><Link to="/hotels?city=Bangalore">Bangalore</Link></li>
              <li><Link to="/hotels?city=Chennai">Chennai</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>For Hosts</h4>
            <ul>
              <li><Link to="/host/list-hotel">List Your Hotel</Link></li>
              <li><Link to="/host/dashboard">Host Dashboard</Link></li>
              <li><Link to="#">Host Guidelines</Link></li>
              <li><Link to="#">Pricing Tips</Link></li>
              <li><Link to="#">Photography Tips</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Support</h4>
            <ul>
              <li><Link to="#">Help Center</Link></li>
              <li><Link to="#">Contact Us</Link></li>
              <li><Link to="#">Cancellation Policy</Link></li>
              <li><Link to="#">Safety Guidelines</Link></li>
              <li><Link to="#">Terms of Service</Link></li>
              <li><Link to="#">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© 2026 ComfortZone Hotels & Resorts Pvt. Ltd. All rights reserved.</p>
          <div className="footer-legal">
            <Link to="#">Privacy</Link>
            <Link to="#">Terms</Link>
            <Link to="#">Cookies</Link>
            <Link to="#">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
