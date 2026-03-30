// BookingPage.js
import React, { useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { createBooking } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { formatCurrency, calcNights, formatDate } from '../utils/helpers';
import { FiMapPin, FiCalendar, FiUsers } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function BookingPage() {
  const { hotelId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  const hotel = state?.hotel;
  const checkIn = state?.checkIn ? new Date(state.checkIn) : null;
  const checkOut = state?.checkOut ? new Date(state.checkOut) : null;
  const guests = state?.guests || 2;
  const rooms = state?.rooms || 1;

  const nights = calcNights(checkIn, checkOut);
  const subtotal = hotel ? hotel.pricePerNight * nights * rooms : 0;
  const taxes = Math.round(subtotal * 0.18);
  const total = subtotal + taxes;

  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '', specialRequests: '' });
  const [loading, setLoading] = useState(false);

  if (!hotel || !checkIn || !checkOut) {
    navigate('/hotels');
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await createBooking({
        hotelId, roomType: 'Standard Room', checkIn, checkOut,
        guests: { adults: guests }, rooms, guestDetails: form
      });
      toast.success('Booking confirmed! 🎉');
      navigate(`/booking/confirm/${data.booking._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ paddingTop: 110, minHeight: '100vh', background: 'var(--off-white)' }}>
      <div className="container" style={{ padding: '2.5rem 1.5rem', display: 'grid', gridTemplateColumns: '1fr 380px', gap: '2rem', maxWidth: 1000 }}>
        <div>
          <h1 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--navy)', marginBottom: '0.5rem' }}>Complete Your Booking</h1>
          <p style={{ color: 'var(--gray-mid)', marginBottom: '2rem', fontSize: 14 }}>Review your details and confirm your reservation</p>

          <form onSubmit={handleSubmit} style={{ background: 'white', border: '1px solid var(--gray-light)', padding: '2rem', borderRadius: 4 }}>
            <h3 style={{ color: 'var(--navy)', marginBottom: '1.25rem', fontSize: '1.05rem' }}>Guest Details</h3>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className="form-input" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input type="email" className="form-input" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
            </div>
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input className="form-input" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
            </div>
            <div className="form-group">
              <label className="form-label">Special Requests (optional)</label>
              <textarea className="form-input" rows={3} value={form.specialRequests} onChange={e => setForm({...form, specialRequests: e.target.value})} placeholder="Early check-in, high floor, etc." />
            </div>
            <div style={{ background: 'var(--sky)', border: '1px solid var(--sky2)', padding: '1rem', marginBottom: '1.25rem', fontSize: 13, color: 'var(--navy)', borderRadius: 2 }}>
              ℹ️ You won't be charged now. This is a reservation request. Payment is made at the property.
            </div>
            <button type="submit" className="btn btn-navy btn-lg btn-full" disabled={loading}>
              {loading ? 'Confirming…' : `Confirm Booking — ${formatCurrency(total)}`}
            </button>
          </form>
        </div>

        {/* Booking summary */}
        <div style={{ background: 'white', border: '1.5px solid var(--navy)', padding: '1.5rem', borderRadius: 4, height: 'fit-content', position: 'sticky', top: 130 }}>
          <h3 style={{ color: 'var(--navy)', fontFamily: 'Playfair Display, serif', marginBottom: '1rem' }}>Booking Summary</h3>
          <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.1rem', color: 'var(--navy)', marginBottom: '0.25rem' }}>{hotel.name}</div>
          <div style={{ fontSize: 13, color: 'var(--gray-mid)', display: 'flex', alignItems: 'center', gap: 4, marginBottom: '1rem' }}>
            <FiMapPin size={12} /> {hotel.location.city}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: '1rem' }}>
            {[['Check-in', formatDate(checkIn)], ['Check-out', formatDate(checkOut)], ['Guests', `${guests} guest${guests > 1 ? 's' : ''}`], ['Rooms', `${rooms} room${rooms > 1 ? 's' : ''}`]].map(([l, v]) => (
              <div key={l} style={{ background: 'var(--off-white)', padding: '8px 12px', borderRadius: 2 }}>
                <div style={{ fontSize: 10, color: 'var(--gray-mid)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 2 }}>{l}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--navy)' }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{ borderTop: '1px solid var(--gray-light)', paddingTop: '1rem' }}>
            {[
              [`${formatCurrency(hotel.pricePerNight)} × ${nights} nights × ${rooms} room(s)`, formatCurrency(subtotal)],
              ['GST (18%)', formatCurrency(taxes)],
            ].map(([l, v]) => (
              <div key={l} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--gray-dark)', marginBottom: 6 }}>
                <span>{l}</span><span>{v}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 700, color: 'var(--navy)', borderTop: '1px solid var(--gray-light)', paddingTop: 10, marginTop: 6 }}>
              <span>Total</span><span>{formatCurrency(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
