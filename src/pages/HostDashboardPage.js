import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMyListings, getHostBookings, deleteHotel } from '../utils/api';
import { formatCurrency, formatDate } from '../utils/helpers';
import toast from 'react-hot-toast';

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

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Terminate "${name}"? It will be removed from public listings immediately.`)) return;
    try {
      await deleteHotel(id);
      const terminatedHotel = listings.find((hotel) => hotel._id === id);
      setListings((current) => current.filter((hotel) => hotel._id !== id));
      if (terminatedHotel) {
        setTerminatedListings((current) => [{ ...terminatedHotel, isActive: false }, ...current]);
      }
      toast.success('Hotel terminated');
    } catch {
      toast.error('Failed to terminate');
    }
  };

  const revenue = bookings.filter((booking) => booking.status === 'confirmed').reduce((acc, booking) => acc + booking.totalAmount, 0);

  return (
    <div style={{ paddingTop: 110, minHeight: '100vh', background: 'var(--off-white)', padding: '8rem 1.5rem 4rem' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem', gap: '1rem', flexWrap: 'wrap' }}>
          <div>
            <h1 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--navy)', marginBottom: 4 }}>Host Dashboard</h1>
            <p style={{ color: 'var(--gray-mid)', fontSize: 14 }}>Manage your active listings, terminated hotel IDs and bookings.</p>
          </div>
          <Link to="/host/list-hotel" className="btn btn-navy">+ List New Hotel</Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
          {[
            ['Active Listings', listings.length, 'Hotel'],
            ['Terminated', terminatedListings.length, 'Archive'],
            ['Total Bookings', bookings.length, 'Bookings'],
            ['Revenue', formatCurrency(revenue), 'Earnings'],
          ].map(([label, value, helper]) => (
            <div key={label} style={{ background: 'white', border: '1px solid var(--gray-light)', padding: '1.25rem', borderRadius: 4 }}>
              <div style={{ fontSize: 12, color: 'var(--gray-mid)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{helper}</div>
              <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.5rem', color: 'var(--navy)', lineHeight: 1, marginTop: 8 }}>{value}</div>
              <div style={{ fontSize: 12, color: 'var(--gray-mid)', marginTop: 4 }}>{label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 0, borderBottom: '2px solid var(--gray-light)', marginBottom: '1.5rem' }}>
          {[['listings', 'My Listings'], ['bookings', 'Guest Bookings']].map(([key, label]) => (
            <button key={key} onClick={() => setTab(key)} style={{ background: 'none', border: 'none', padding: '12px 20px', fontSize: 14, fontWeight: 600, color: tab === key ? 'var(--navy)' : 'var(--gray-mid)', borderBottom: tab === key ? '2px solid var(--navy)' : '2px solid transparent', marginBottom: -2, cursor: 'pointer', fontFamily: 'Inter, sans-serif', transition: 'color 0.2s' }}>
              {label}
            </button>
          ))}
        </div>

        {loading ? <div className="spinner" /> : tab === 'listings' ? (
          <>
            {listings.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🏨</div>
                <h3>No active listings</h3>
                <p>Terminated hotels stay hidden after refresh now. Add a new hotel whenever you are ready.</p>
                <Link to="/host/list-hotel" className="btn btn-navy">List a Hotel</Link>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {listings.map(hotel => (
                  <div key={hotel._id} style={{ background: 'white', border: '1px solid var(--gray-light)', padding: '1.25rem 1.5rem', borderRadius: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                    <div>
                      <Link to={`/hotels/${hotel._id}`} style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.1rem', color: 'var(--navy)', display: 'block', marginBottom: 4 }}>{hotel.name}</Link>
                      <div style={{ fontSize: 13, color: 'var(--gray-mid)', marginBottom: 6 }}>{hotel.location.city}, {hotel.location.state}</div>
                      <div style={{ display: 'flex', gap: '1rem', fontSize: 13, flexWrap: 'wrap' }}>
                        <span>ID: <code>{hotel._id}</code></span>
                        <span>⭐ {hotel.rating > 0 ? hotel.rating.toFixed(1) : 'New'} ({hotel.totalReviews} reviews)</span>
                        <span>{formatCurrency(hotel.pricePerNight)} / night</span>
                        <span className="badge badge-green">Active</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                      <Link to={`/host/edit/${hotel._id}`} className="btn btn-outline btn-sm">Edit</Link>
                      <button onClick={() => handleDelete(hotel._id, hotel.name)} style={{ background: 'none', border: '1px solid var(--red)', color: 'var(--red)', padding: '7px 14px', fontSize: 12, cursor: 'pointer', borderRadius: 2, fontFamily: 'Inter, sans-serif' }}>Terminate</button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div style={{ background: 'white', border: '1px solid var(--gray-light)', padding: '1.25rem 1.5rem', borderRadius: 4, marginTop: '1.25rem' }}>
              <button
                onClick={() => setShowTerminated(v => !v)}
                style={{ background: 'none', border: 'none', padding: 0, fontSize: 14, fontWeight: 600, color: 'var(--navy)', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}
              >
                {showTerminated ? 'Hide' : 'Show'} terminated hotel IDs ({terminatedListings.length})
              </button>

              {showTerminated && (
                terminatedListings.length === 0 ? (
                  <p style={{ marginTop: '1rem', color: 'var(--gray-mid)', fontSize: 14 }}>No terminated hotels right now.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
                    {terminatedListings.map(hotel => (
                      <div key={hotel._id} style={{ border: '1px solid var(--gray-light)', borderRadius: 4, padding: '1rem 1.1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                        <div>
                          <strong style={{ display: 'block', color: 'var(--navy)', marginBottom: 4 }}>{hotel.name}</strong>
                          <div style={{ fontSize: 13, color: 'var(--gray-mid)' }}>{hotel.location.city}, {hotel.location.state}</div>
                          <div style={{ fontSize: 13, color: 'var(--gray-dark)', marginTop: 6 }}>Terminated ID: <code>{hotel._id}</code></div>
                        </div>
                        <span className="badge badge-red">Terminated</span>
                      </div>
                    ))}
                  </div>
                )
              )}
            </div>
          </>
        ) : (
          bookings.length === 0 ? (
            <div className="empty-state"><div className="empty-icon">📄</div><h3>No bookings yet</h3><p>Bookings will appear here once guests reserve your hotels.</p></div>
          ) : (
            <div style={{ background: 'white', border: '1px solid var(--gray-light)', borderRadius: 4, overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ background: 'var(--off-white)', borderBottom: '1px solid var(--gray-light)' }}>
                    {['Ref', 'Hotel', 'Guest', 'Check-in', 'Check-out', 'Amount', 'Status'].map(h => (
                      <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontWeight: 600, fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--gray-dark)' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookings.map(b => (
                    <tr key={b._id} style={{ borderBottom: '1px solid var(--gray-light)' }}>
                      <td style={{ padding: '12px 14px', fontFamily: 'monospace', fontSize: 12, color: 'var(--blue)', fontWeight: 600 }}>{b.bookingRef}</td>
                      <td style={{ padding: '12px 14px', fontWeight: 500, color: 'var(--navy)' }}>{b.hotel?.name}</td>
                      <td style={{ padding: '12px 14px', color: 'var(--gray-dark)' }}>{b.user?.name}<br /><span style={{ color: 'var(--gray-mid)', fontSize: 11 }}>{b.user?.email}</span></td>
                      <td style={{ padding: '12px 14px' }}>{formatDate(b.checkIn)}</td>
                      <td style={{ padding: '12px 14px' }}>{formatDate(b.checkOut)}</td>
                      <td style={{ padding: '12px 14px', fontWeight: 700, color: 'var(--navy)' }}>{formatCurrency(b.totalAmount)}</td>
                      <td style={{ padding: '12px 14px' }}><span className={`badge badge-${b.status === 'confirmed' ? 'green' : b.status === 'cancelled' ? 'red' : 'gold'}`}>{b.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        )}
      </div>
    </div>
  );
}
