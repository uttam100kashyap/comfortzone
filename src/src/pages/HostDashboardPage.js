import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { deleteHotel, getHostBookings, getMyListings } from '../utils/api';
import { formatCurrency, formatDate } from '../utils/helpers';

export default function HostDashboardPage() {
  const [listings, setListings] = useState([]);
  const [terminatedListings, setTerminatedListings] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('listings');
  const [showTerminated, setShowTerminated] = useState(false);

  useEffect(() => {
    document.title = 'Host Dashboard - ComfortZone';
    Promise.all([getMyListings('active'), getMyListings('inactive'), getHostBookings()])
      .then(([activeRes, inactiveRes, bookingsRes]) => {
        setListings(activeRes.data.hotels || []);
        setTerminatedListings(inactiveRes.data.hotels || []);
        setBookings(bookingsRes.data.bookings || []);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleTerminate = async (id, name) => {
    if (!window.confirm(`Terminate "${name}"? It will be removed from public listings immediately.`)) return;

    try {
      await deleteHotel(id);
      const terminatedHotel = listings.find((hotel) => hotel._id === id);
      setListings((current) => current.filter((hotel) => hotel._id !== id));
      if (terminatedHotel) {
        setTerminatedListings((current) => [{ ...terminatedHotel, isActive: false }, ...current]);
      }
      toast.success('Hotel terminated successfully');
    } catch {
      toast.error('Failed to terminate hotel');
    }
  };

  const revenue = bookings
    .filter((booking) => booking.status === 'confirmed')
    .reduce((total, booking) => total + booking.totalAmount, 0);

  const cardStyle = {
    background: 'rgba(255, 251, 246, 0.98)',
    border: '1px solid var(--gray-light)',
    padding: '1.25rem 1.5rem',
    borderRadius: 20,
    boxShadow: 'var(--shadow-sm)'
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--off-white)', padding: '8rem 1.5rem 4rem' }}>
      <div style={{ maxWidth: 1120, margin: '0 auto' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '1rem',
            marginBottom: '2rem',
            flexWrap: 'wrap'
          }}
        >
          <div>
            <h1 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--navy)', marginBottom: 4 }}>Host Dashboard</h1>
            <p style={{ color: 'var(--gray-mid)', fontSize: 14 }}>
              Manage your active listings, terminated IDs, and booking activity.
            </p>
          </div>
          <Link to="/host/list-hotel" className="btn btn-navy">
            + List New Hotel
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          {[
            ['Active Listings', listings.length, 'Hotel'],
            ['Terminated', terminatedListings.length, 'Archive'],
            ['Confirmed', bookings.filter((booking) => booking.status === 'confirmed').length, 'Bookings'],
            ['Revenue', formatCurrency(revenue), 'Earnings']
          ].map(([label, value, helper]) => (
            <div key={label} style={cardStyle}>
              <div style={{ fontSize: 12, color: 'var(--gray-mid)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{helper}</div>
              <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.7rem', color: 'var(--navy)', marginTop: 8 }}>{value}</div>
              <div style={{ fontSize: 13, color: 'var(--gray-dark)', marginTop: 4 }}>{label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 0, borderBottom: '2px solid var(--gray-light)', marginBottom: '1.5rem' }}>
          {[['listings', 'My Listings'], ['bookings', 'Guest Bookings']].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              style={{
                background: 'none',
                border: 'none',
                padding: '12px 20px',
                fontSize: 14,
                fontWeight: 600,
                color: tab === key ? 'var(--navy)' : 'var(--gray-mid)',
                borderBottom: tab === key ? '2px solid var(--navy)' : '2px solid transparent',
                marginBottom: -2,
                cursor: 'pointer'
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="spinner" />
        ) : tab === 'listings' ? (
          <>
            {listings.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-copy">
                  <h3>No active listings</h3>
                  <p>Your terminated hotels stay hidden after refresh now. Add a fresh listing when you are ready.</p>
                </div>
                <Link to="/host/list-hotel" className="btn btn-primary">
                  List a hotel
                </Link>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {listings.map((hotel) => (
                  <div
                    key={hotel._id}
                    style={{
                      ...cardStyle,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '1rem',
                      flexWrap: 'wrap'
                    }}
                  >
                    <div style={{ flex: 1, minWidth: 260 }}>
                      <Link
                        to={`/hotels/${hotel._id}`}
                        style={{
                          fontFamily: 'Playfair Display, serif',
                          fontSize: '1.2rem',
                          color: 'var(--navy)',
                          display: 'block',
                          marginBottom: 4
                        }}
                      >
                        {hotel.name}
                      </Link>
                      <div style={{ fontSize: 13, color: 'var(--gray-mid)', marginBottom: 6 }}>
                        {hotel.location.city}, {hotel.location.state}
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', fontSize: 13, color: 'var(--gray-dark)' }}>
                        <span>ID: <code>{hotel._id}</code></span>
                        <span>Rating: {hotel.rating > 0 ? hotel.rating.toFixed(1) : 'New'} ({hotel.totalReviews} reviews)</span>
                        <span>{formatCurrency(hotel.pricePerNight)} / night</span>
                        <span className="badge badge-green">Active</span>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '0.6rem', flexShrink: 0, flexWrap: 'wrap' }}>
                      <Link to={`/host/edit/${hotel._id}`} className="btn btn-outline btn-sm">
                        Edit
                      </Link>
                      <button
                        onClick={() => handleTerminate(hotel._id, hotel.name)}
                        className="btn btn-sm"
                        style={{ background: 'rgba(185, 56, 42, 0.1)', color: 'var(--red)' }}
                      >
                        Terminate
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div style={{ marginTop: '1.5rem', ...cardStyle }}>
              <button
                onClick={() => setShowTerminated((current) => !current)}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  color: 'var(--navy)',
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                {showTerminated ? 'Hide' : 'Show'} terminated hotel IDs ({terminatedListings.length})
              </button>

              {showTerminated && (
                terminatedListings.length === 0 ? (
                  <p style={{ marginTop: '1rem', color: 'var(--gray-mid)', fontSize: 14 }}>No terminated hotels right now.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '1rem' }}>
                    {terminatedListings.map((hotel) => (
                      <div
                        key={hotel._id}
                        style={{
                          border: '1px solid var(--gray-light)',
                          borderRadius: 14,
                          padding: '1rem 1.1rem',
                          background: 'white',
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: '1rem',
                          flexWrap: 'wrap'
                        }}
                      >
                        <div>
                          <strong style={{ display: 'block', color: 'var(--navy)', marginBottom: 4 }}>{hotel.name}</strong>
                          <div style={{ fontSize: 13, color: 'var(--gray-mid)' }}>{hotel.location.city}, {hotel.location.state}</div>
                          <div style={{ fontSize: 13, color: 'var(--gray-dark)', marginTop: 6 }}>
                            Terminated ID: <code>{hotel._id}</code>
                          </div>
                        </div>
                        <span className="badge badge-red" style={{ alignSelf: 'flex-start' }}>
                          Terminated
                        </span>
                      </div>
                    ))}
                  </div>
                )
              )}
            </div>
          </>
        ) : bookings.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-copy">
              <h3>No bookings yet</h3>
              <p>Guest reservations will appear here once your hotels start receiving bookings.</p>
            </div>
          </div>
        ) : (
          <div style={{ ...cardStyle, overflow: 'hidden', padding: 0 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr style={{ background: 'var(--off-white)', borderBottom: '1px solid var(--gray-light)' }}>
                  {['Ref', 'Hotel', 'Guest', 'Check-in', 'Check-out', 'Amount', 'Status'].map((heading) => (
                    <th
                      key={heading}
                      style={{
                        padding: '10px 14px',
                        textAlign: 'left',
                        fontWeight: 600,
                        fontSize: 11,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: 'var(--gray-dark)'
                      }}
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking._id} style={{ borderBottom: '1px solid var(--gray-light)' }}>
                    <td style={{ padding: '12px 14px', fontFamily: 'monospace', fontSize: 12, color: 'var(--blue)', fontWeight: 600 }}>
                      {booking.bookingRef}
                    </td>
                    <td style={{ padding: '12px 14px', fontWeight: 500, color: 'var(--navy)' }}>{booking.hotel?.name}</td>
                    <td style={{ padding: '12px 14px', color: 'var(--gray-dark)' }}>
                      {booking.user?.name}
                      <br />
                      <span style={{ color: 'var(--gray-mid)', fontSize: 11 }}>{booking.user?.email}</span>
                    </td>
                    <td style={{ padding: '12px 14px' }}>{formatDate(booking.checkIn)}</td>
                    <td style={{ padding: '12px 14px' }}>{formatDate(booking.checkOut)}</td>
                    <td style={{ padding: '12px 14px', fontWeight: 700, color: 'var(--navy)' }}>{formatCurrency(booking.totalAmount)}</td>
                    <td style={{ padding: '12px 14px' }}>
                      <span className={`badge badge-${booking.status === 'confirmed' ? 'green' : booking.status === 'cancelled' ? 'red' : 'gold'}`}>
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
