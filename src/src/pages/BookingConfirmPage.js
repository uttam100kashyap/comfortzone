import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBookingById } from '../utils/api';
import { formatCurrency, formatDate } from '../utils/helpers';
import { FiCheck, FiCalendar, FiMapPin, FiDownload } from 'react-icons/fi';

export default function BookingConfirmPage() {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'Booking Confirmed — ComfortZone';
    getBookingById(bookingId).then(({ data }) => setBooking(data.booking)).finally(() => setLoading(false));
  }, [bookingId]);

  if (loading) return <div className="page-loader" style={{ paddingTop: 110 }}><div className="spinner" /></div>;
  if (!booking) return null;

  return (
    <div style={{ paddingTop: 110, minHeight: '100vh', background: 'var(--off-white)', padding: '6rem 1.5rem 4rem' }}>
      <div style={{ maxWidth: 640, margin: '0 auto' }}>
        {/* Success banner */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--green)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem', color: 'white' }}>
            <FiCheck size={32} strokeWidth={3} />
          </div>
          <h1 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--navy)', fontSize: '2rem', marginBottom: '0.5rem' }}>Booking Confirmed!</h1>
          <p style={{ color: 'var(--gray-mid)', fontSize: 15 }}>Your reservation has been confirmed. A confirmation has been sent to your email.</p>
        </div>

        {/* Booking card */}
        <div style={{ background: 'white', border: '1px solid var(--gray-light)', borderRadius: 4, overflow: 'hidden' }}>
          <div style={{ background: 'var(--navy)', padding: '1.25rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 4 }}>Booking Reference</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: 'white', letterSpacing: '0.1em', fontFamily: 'monospace' }}>{booking.bookingRef}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ display: 'inline-block', background: '#D1FAE5', color: '#065F46', fontSize: 12, fontWeight: 700, padding: '4px 12px', borderRadius: 20 }}>✓ CONFIRMED</div>
            </div>
          </div>

          <div style={{ padding: '1.5rem' }}>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.3rem', color: 'var(--navy)', marginBottom: 4 }}>{booking.hotel?.name}</div>
            <div style={{ fontSize: 13, color: 'var(--gray-mid)', display: 'flex', alignItems: 'center', gap: 4, marginBottom: '1.5rem' }}>
              <FiMapPin size={12} /> {booking.hotel?.location?.city}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: '1.5rem' }}>
              {[
                ['Check-in', formatDate(booking.checkIn)],
                ['Check-out', formatDate(booking.checkOut)],
                ['Nights', booking.totalNights],
                ['Rooms', booking.rooms],
              ].map(([l, v]) => (
                <div key={l} style={{ background: 'var(--off-white)', padding: '10px', textAlign: 'center', borderRadius: 2 }}>
                  <div style={{ fontSize: 10, color: 'var(--gray-mid)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>{l}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--navy)' }}>{v}</div>
                </div>
              ))}
            </div>

            <div style={{ borderTop: '1px solid var(--gray-light)', paddingTop: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 700, color: 'var(--navy)' }}>
                <span>Total Amount</span>
                <span>{formatCurrency(booking.totalAmount)}</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--gray-mid)', marginTop: 4 }}>Payment due at property</div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/my-bookings" className="btn btn-navy">View My Bookings</Link>
          <Link to="/hotels" className="btn btn-outline">Find More Hotels</Link>
        </div>
      </div>
    </div>
  );
}
