import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiInstagram, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-shell">
        <div className="footer-story">
          <div className="footer-logo">
            <div className="footer-logo-icon">CZ</div>
            <div>
              <strong>ComfortZone</strong>
              <span>Curated hotels and memorable stays</span>
            </div>
          </div>

          <h3>Travel discovery with warmer color, stronger photos, and a cleaner booking story.</h3>
          <p>
            ComfortZone helps guests browse boutique hotels, verified city stays, and host-ready properties with a
            calmer visual experience built on your existing React and Express stack.
          </p>

          <div className="footer-contact">
            <a href="mailto:support@comfortzone.in">
              <FiMail size={15} /> support@comfortzone.in
            </a>
            <a href="tel:+9118001234567">
              <FiPhone size={15} /> 1800-123-4567
            </a>
            <span>
              <FiMapPin size={15} /> India-wide hotel coverage
            </span>
          </div>
        </div>

        <div className="footer-links-grid">
          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              <li>
                <Link to="/hotels">All hotels</Link>
              </li>
              <li>
                <Link to="/hotels?city=Goa">Beach stays</Link>
              </li>
              <li>
                <Link to="/hotels?city=Jaipur">Heritage stays</Link>
              </li>
              <li>
                <Link to="/hotels?city=Shimla">Mountain retreats</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>For hosts</h4>
            <ul>
              <li>
                <Link to="/host/list-hotel">List your hotel</Link>
              </li>
              <li>
                <Link to="/host/dashboard">Host dashboard</Link>
              </li>
              <li>
                <a href="mailto:hosts@comfortzone.in">Host support</a>
              </li>
              <li>
                <a href="mailto:hosts@comfortzone.in">Photo tips</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li>
                <Link to="/profile">My profile</Link>
              </li>
              <li>
                <Link to="/my-bookings">Bookings</Link>
              </li>
              <li>
                <a href="mailto:support@comfortzone.in">Help center</a>
              </li>
              <li>
                <a href="https://instagram.com" target="_blank" rel="noreferrer">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-cta">
          <span className="footer-cta-label">Now showing</span>
          <h4>Design-forward stays, cleaner GitHub docs, and a more premium first impression.</h4>
          <Link to="/hotels" className="footer-cta-link">
            Browse hotels <FiArrowRight size={15} />
          </Link>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="footer-social">
            <FiInstagram size={16} /> Follow the visual direction
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>Copyright 2026 ComfortZone Hotels and Resorts. Built with React, Express, and MongoDB.</p>
          <div className="footer-legal">
            <span>UI refresh in active development</span>
            <span>Local-first workflow in VS Code</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
