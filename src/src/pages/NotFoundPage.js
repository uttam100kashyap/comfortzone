import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div style={{ paddingTop: 110, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--off-white)', padding: '8rem 1.5rem' }}>
      <div style={{ textAlign: 'center', maxWidth: 480 }}>
        <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '7rem', color: 'var(--navy)', lineHeight: 1, marginBottom: '1rem' }}>404</div>
        <h1 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--navy)', marginBottom: '1rem' }}>Page not found</h1>
        <p style={{ color: 'var(--gray-mid)', lineHeight: 1.7, marginBottom: '2rem' }}>The page you're looking for doesn't exist or has been moved. Let's get you back on track.</p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/" className="btn btn-navy btn-lg">Go Home</Link>
          <Link to="/hotels" className="btn btn-outline btn-lg">Find Hotels</Link>
        </div>
      </div>
    </div>
  );
}
