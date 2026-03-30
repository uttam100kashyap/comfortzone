import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  FiCalendar,
  FiChevronDown,
  FiCompass,
  FiGrid,
  FiHome,
  FiLogOut,
  FiMapPin,
  FiMenu,
  FiUser,
  FiX
} from 'react-icons/fi';
import './Navbar.css';

export default function Navbar() {
  const { user, logout, isAuthenticated, isHost, setShowLogin, setShowSignup } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
  }, [location]);

  const handleLogout = () => {
    logout();
    navigate('/');
    setDropdownOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled || !isHome ? 'navbar-solid' : 'navbar-transparent'}`}>
      <div className="navbar-topbar">
        <div className="container navbar-topbar-inner">
          <div className="navbar-topbar-left">
            <span className="topbar-pill">
              <FiCompass size={13} />
              Boutique travel refresh is live
            </span>
            <span className="topbar-copy">Discover coastal, heritage, and mountain stays in one calmer booking flow.</span>
          </div>
          <div className="navbar-topbar-right">
            <a href="tel:+9118001234567">1800-123-4567</a>
            <a href="mailto:support@comfortzone.in">support@comfortzone.in</a>
          </div>
        </div>
      </div>

      <div className="navbar-main">
        <div className="container navbar-main-inner">
          <Link to="/" className="navbar-logo">
            <div className="logo-icon">
              <span>CZ</span>
            </div>
            <div className="logo-text">
              <strong>ComfortZone</strong>
              <span>Curated hotels and stays</span>
            </div>
          </Link>

          <div className="navbar-links">
            <Link to="/hotels" className="nav-link">
              Explore stays
            </Link>
            <button type="button" className="nav-link" onClick={() => navigate('/hotels?city=Goa')}>
              Goa edit
            </button>
            <button type="button" className="nav-link" onClick={() => navigate('/hotels?city=Jaipur')}>
              Heritage picks
            </button>
            {isHost && (
              <>
                <Link to="/host/dashboard" className="nav-link">
                  Dashboard
                </Link>
                <Link to="/host/list-hotel" className="nav-link nav-link-highlight">
                  List your hotel
                </Link>
              </>
            )}
          </div>

          <div className="navbar-right">
            {!isAuthenticated ? (
              <div className="navbar-auth-btns">
                <button className="btn btn-ghost btn-sm" onClick={() => setShowLogin(true)}>
                  Sign in
                </button>
                <button className="btn btn-primary btn-sm" onClick={() => setShowSignup(true)}>
                  Join free
                </button>
              </div>
            ) : (
              <div
                className="navbar-user"
                onClick={() => setDropdownOpen((open) => !open)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setDropdownOpen((open) => !open);
                  }
                }}
                role="button"
                tabIndex={0}
              >
                <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
                <div className="user-summary">
                  <span className="user-name">{user.name.split(' ')[0]}</span>
                  <span className="user-role">{user.role}</span>
                </div>
                <FiChevronDown size={14} />
                {dropdownOpen && (
                  <div className="user-dropdown">
                    <div className="dropdown-header">
                      <div className="dropdown-avatar">{user.name.charAt(0).toUpperCase()}</div>
                      <div>
                        <div className="dropdown-name">{user.name}</div>
                        <div className="dropdown-email">{user.email}</div>
                      </div>
                    </div>
                    <div className="dropdown-divider" />
                    <Link to="/profile" className="dropdown-item">
                      <FiUser size={15} /> My profile
                    </Link>
                    <Link to="/my-bookings" className="dropdown-item">
                      <FiCalendar size={15} /> My bookings
                    </Link>
                    {isHost && (
                      <>
                        <Link to="/host/dashboard" className="dropdown-item">
                          <FiGrid size={15} /> Host dashboard
                        </Link>
                        <Link to="/host/list-hotel" className="dropdown-item">
                          <FiHome size={15} /> List a hotel
                        </Link>
                      </>
                    )}
                    {!isHost && (
                      <button className="dropdown-item" type="button" onClick={() => navigate('/profile')}>
                        <FiMapPin size={15} /> Become a host
                      </button>
                    )}
                    <div className="dropdown-divider" />
                    <button className="dropdown-item dropdown-logout" onClick={handleLogout} type="button">
                      <FiLogOut size={15} /> Sign out
                    </button>
                  </div>
                )}
              </div>
            )}

            <button className="mobile-menu-btn" onClick={() => setMenuOpen((open) => !open)} type="button">
              {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          <Link to="/hotels" className="mobile-link">
            Explore stays
          </Link>
          <button type="button" className="mobile-link" onClick={() => navigate('/hotels?city=Goa')}>
            Goa edit
          </button>
          <button type="button" className="mobile-link" onClick={() => navigate('/hotels?city=Jaipur')}>
            Heritage picks
          </button>
          {isAuthenticated ? (
            <>
              <Link to="/profile" className="mobile-link">
                My profile
              </Link>
              <Link to="/my-bookings" className="mobile-link">
                My bookings
              </Link>
              {isHost && (
                <Link to="/host/dashboard" className="mobile-link">
                  Host dashboard
                </Link>
              )}
              {isHost && (
                <Link to="/host/list-hotel" className="mobile-link">
                  List your hotel
                </Link>
              )}
              <button onClick={handleLogout} className="mobile-link mobile-logout" type="button">
                Sign out
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => {
                  setShowLogin(true);
                  setMenuOpen(false);
                }}
                className="mobile-link"
                type="button"
              >
                Sign in
              </button>
              <button
                onClick={() => {
                  setShowSignup(true);
                  setMenuOpen(false);
                }}
                className="mobile-link"
                type="button"
              >
                Join free
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
