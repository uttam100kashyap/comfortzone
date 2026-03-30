// MyBookingsPage.js
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMyBookings, cancelBooking } from '../utils/api';
import { formatCurrency, formatDate } from '../utils/helpers';
import toast from 'react-hot-toast';

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'My Bookings — ComfortZone';
    getMyBookings().then(({ data }) => setBookings(data.bookings)).finally(() => setLoading(false));
  }, []);

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    try {
      const { data } = await cancelBooking(id);
      setBookings(b => b.map(x => x._id === id ? data.booking : x));
      toast.success('Booking cancelled');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to cancel');
    }
  };

  const statusColors = { confirmed: '#D1FAE5', cancelled: '#FEE2E2', pending: '#FEF3C7', completed: '#E0E7FF' };
  const statusText = { confirmed: '#065F46', cancelled: '#991B1B', pending: '#92400E', completed: '#3730A3' };

  return (
    <div style={{ paddingTop: 110, minHeight: '100vh', background: 'var(--off-white)', padding: '8rem 1.5rem 4rem' }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--navy)', marginBottom: '0.5rem' }}>My Bookings</h1>
        <p style={{ color: 'var(--gray-mid)', marginBottom: '2rem', fontSize: 14 }}>All your hotel reservations in one place</p>

        {loading ? <div className="spinner" /> : bookings.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📅</div>
            <h3>No bookings yet</h3>
            <p>Start exploring hotels and make your first booking!</p>
            <Link to="/hotels" className="btn btn-navy">Find Hotels</Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {bookings.map(b => (
              <div key={b._id} style={{ background: 'white', border: '1px solid var(--gray-light)', borderRadius: 4, overflow: 'hidden' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '1rem', padding: '1.25rem 1.5rem', alignItems: 'start' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                      <Link to={`/hotels/${b.hotel?._id}`} style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.15rem', color: 'var(--navy)' }}>{b.hotel?.name}</Link>
                      <span style={{ background: statusColors[b.status], color: statusText[b.status], fontSize: 11, fontWeight: 700, padding: '2px 10px', borderRadius: 20 }}>{b.status.toUpperCase()}</span>
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--gray-mid)', marginBottom: '0.75rem' }}>{b.hotel?.location?.city} · Ref: <strong style={{ color: 'var(--navy)', fontFamily: 'monospace' }}>{b.bookingRef}</strong></div>
                    <div style={{ display: 'flex', gap: '1.5rem', fontSize: 13 }}>
                      <span>📅 {formatDate(b.checkIn)} → {formatDate(b.checkOut)}</span>
                      <span>🌙 {b.totalNights} nights</span>
                      <span>🚪 {b.rooms} room(s)</span>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.3rem', color: 'var(--navy)', marginBottom: 4 }}>{formatCurrency(b.totalAmount)}</div>
                    <div style={{ fontSize: 11, color: 'var(--gray-mid)', marginBottom: '0.75rem' }}>inc. GST</div>
                    {b.status === 'confirmed' && (
                      <button onClick={() => handleCancel(b._id)} style={{ background: 'none', border: '1px solid var(--red)', color: 'var(--red)', padding: '5px 12px', fontSize: 12, cursor: 'pointer', borderRadius: 2, fontFamily: 'Inter, sans-serif' }}>Cancel</button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
