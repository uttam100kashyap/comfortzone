import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { updateProfile, becomeHost } from '../utils/api';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '' });
  const [loading, setLoading] = useState(false);
  const [hostLoading, setHostLoading] = useState(false);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await updateProfile(form);
      updateUser(data.user);
      toast.success('Profile updated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  const handleBecomeHost = async () => {
    if (!window.confirm('Become a host? You will be able to list hotels on ComfortZone.')) return;
    setHostLoading(true);
    try {
      const { data } = await becomeHost();
      updateUser(data.user);
      toast.success('You are now a host! 🏨');
    } catch (err) {
      toast.error('Failed to upgrade account');
    } finally {
      setHostLoading(false);
    }
  };

  const isHost = user?.role === 'host' || user?.role === 'admin';

  return (
    <div style={{ paddingTop: 110, minHeight: '100vh', background: 'var(--off-white)', padding: '8rem 1.5rem 4rem' }}>
      <div style={{ maxWidth: 640, margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--navy)', marginBottom: '2rem' }}>My Profile</h1>

        {/* Avatar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', background: 'white', border: '1px solid var(--gray-light)', padding: '1.5rem', borderRadius: 4, marginBottom: '1.5rem' }}>
          <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--navy)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 700 }}>
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <div style={{ fontSize: '1.2rem', fontFamily: 'Playfair Display, serif', color: 'var(--navy)', marginBottom: 4 }}>{user?.name}</div>
            <div style={{ fontSize: 13, color: 'var(--gray-mid)', marginBottom: 6 }}>{user?.email}</div>
            <span className={`badge badge-${isHost ? 'gold' : 'blue'}`}>{(user?.role || 'user').toUpperCase()}</span>
          </div>
        </div>

        {/* Edit form */}
        <div style={{ background: 'white', border: '1px solid var(--gray-light)', padding: '1.5rem', borderRadius: 4, marginBottom: '1.5rem' }}>
          <h3 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--navy)', marginBottom: '1.25rem' }}>Edit Details</h3>
          <form onSubmit={handleUpdate}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className="form-input" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input className="form-input" value={user?.email} disabled style={{ background: 'var(--off-white)', cursor: 'not-allowed' }} />
            </div>
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input className="form-input" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="+91 98765 43210" />
            </div>
            <button type="submit" className="btn btn-navy" disabled={loading}>{loading ? 'Saving…' : 'Save Changes'}</button>
          </form>
        </div>

        {/* Quick links */}
        <div style={{ background: 'white', border: '1px solid var(--gray-light)', padding: '1.5rem', borderRadius: 4, marginBottom: '1.5rem' }}>
          <h3 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--navy)', marginBottom: '1rem' }}>Quick Links</h3>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <Link to="/my-bookings" className="btn btn-outline btn-sm">My Bookings</Link>
            {isHost && <Link to="/host/dashboard" className="btn btn-outline btn-sm">Host Dashboard</Link>}
            {isHost && <Link to="/host/list-hotel" className="btn btn-outline btn-sm">List a Hotel</Link>}
          </div>
        </div>

        {/* Become host */}
        {!isHost && (
          <div style={{ background: 'var(--navy)', padding: '2rem', borderRadius: 4, color: 'white' }}>
            <h3 style={{ fontFamily: 'Playfair Display, serif', marginBottom: '0.75rem' }}>Become a Host 🏨</h3>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.65)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
              List your hotel on ComfortZone and start earning. It's free to list, and you set your own prices.
            </p>
            <button onClick={handleBecomeHost} disabled={hostLoading} className="btn btn-primary btn-lg" style={{ background: 'white', color: 'var(--navy)' }}>
              {hostLoading ? 'Upgrading…' : 'Upgrade to Host — It\'s Free'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
