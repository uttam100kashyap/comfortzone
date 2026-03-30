import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FiMenu, FiX, FiUser, FiChevronDown, FiLogOut, FiCalendar, FiHome, FiGrid } from 'react-icons/fi';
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
    const onScroll = () => setScrolled(window.scrollY > 60);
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
      {/* Top utility bar */}
      <div className="navbar-topbar">
        <div className="container navbar-topbar-inner">
          <div className="navbar-topbar-left">
            <span>📞 1800-123-4567 (Toll Free)</span>
            <span>|</span>
            <a href="mailto:support@comfortzone.in">support@comfortzone.in</a>
          </div>
          <div className="navbar-topbar-right">
            {!isAuthenticated ? (
              <>
                <button onClick={() => setShowLogin(true)} className="topbar-link">Sign In</button>
                <span>|</span>
                <button onClick={() => setShowSignup(true)} className="topbar-link">Create Account</button>
              </>
            ) : (
              <span className="topbar-greeting">Hello, {user.name.split(' ')[0]} 👋</span>
            )}
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="navbar-main">
        <div className="container navbar-main-inner">
          {/* Logo */}
          <Link to="/" className="navbar-logo">
            <div className="logo-icon">
              <span>CZ</span>
            </div>
            <div className="logo-text">
              <strong>ComfortZone</strong>
              <span>Hotels & Resorts</span>
            </div>
          </Link>

          {/* Desktop nav links */}
          <div className="navbar-links">
            <Link to="/hotels" className="nav-link">Find Hotels</Link>
            {isHost && (
              <>
                <Link to="/host/dashboard" className="nav-link">Dashboard</Link>
                <Link to="/host/list-hotel" className="nav-link nav-link-highlight">+ List Hotel</Link>
              </>
            )}
            {!isHost && isAuthenticated && (
              <button
                className="nav-link nav-link-highlight"
                onClick={() => navigate('/profile')}
              >
                Become a Host
              </button>
            )}
          </div>

          {/* Right side */}
          <div className="navbar-right">
            {!isAuthenticated ? (
              <div className="navbar-auth-btns">
                <button className="btn btn-ghost btn-sm" onClick={() => setShowLogin(true)}>Sign In</button>
                <button className="btn btn-navy btn-sm" onClick={() => setShowSignup(true)}>Join Free</button>
              </div>
            ) : (
              <div className="navbar-user" onClick={() => setDropdownOpen(!dropdownOpen)}>
                <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
                <span className="user-name">{user.name.split(' ')[0]}</span>
                <FiChevronDown size={14} />
                {dropdownOpen && (
                  <div className="user-dropdown">
                    <div className="dropdown-header">
                      <div className="dropdown-avatar">{user.name.charAt(0).toUpperCase()}</div>
                      <div>
                        <div className="dropdown-name">{user.name}</div>
                        <div className="dropdown-email">{user.email}</div>
                        <span className={`badge badge-${user.role === 'host' ? 'gold' : 'blue'}`}>
                          {user.role.toUpperCase()}
                        </span>
                      </div>
                    </div>
                    <div className="dropdown-divider" />
                    <Link to="/profile" className="dropdown-item"><FiUser size={15} /> My Profile</Link>
                    <Link to="/my-bookings" className="dropdown-item"><FiCalendar size={15} /> My Bookings</Link>
                    {isHost && (
                      <>
                        <Link to="/host/dashboard" className="dropdown-item"><FiGrid size={15} /> Host Dashboard</Link>
                        <Link to="/host/list-hotel" className="dropdown-item"><FiHome size={15} /> List a Hotel</Link>
                      </>
                    )}
                    <div className="dropdown-divider" />
                    <button className="dropdown-item dropdown-logout" onClick={handleLogout}>
                      <FiLogOut size={15} /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Mobile menu toggle */}
            <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="mobile-menu">
          <Link to="/hotels" className="mobile-link">Find Hotels</Link>
          {isAuthenticated ? (
            <>
              <Link to="/profile" className="mobile-link">My Profile</Link>
              <Link to="/my-bookings" className="mobile-link">My Bookings</Link>
              {isHost && <Link to="/host/dashboard" className="mobile-link">Host Dashboard</Link>}
              {isHost && <Link to="/host/list-hotel" className="mobile-link">List a Hotel</Link>}
              <button onClick={handleLogout} className="mobile-link mobile-logout">Sign Out</button>
            </>
          ) : (
            <>
              <button onClick={() => { setShowLogin(true); setMenuOpen(false); }} className="mobile-link">Sign In</button>
              <button onClick={() => { setShowSignup(true); setMenuOpen(false); }} className="mobile-link">Join Free</button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
