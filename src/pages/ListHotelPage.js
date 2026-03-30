import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createHotel, updateHotel, getHotelById } from '../utils/api';
import { amenityLabels } from '../utils/helpers';
import toast from 'react-hot-toast';

const AMENITIES = Object.keys(amenityLabels);
const CATEGORIES = ['luxury','boutique','budget','resort','business','heritage','villa'];

function HotelForm({ initialData, onSubmit, loading, title }) {
  const [form, setForm] = useState(initialData);

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));
  const setLoc = (key, val) => setForm(f => ({ ...f, location: { ...f.location, [key]: val } }));

  const toggleAmenity = (a) => {
    setForm(f => ({
      ...f,
      amenities: f.amenities.includes(a) ? f.amenities.filter(x => x !== a) : [...f.amenities, a]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  const inputStyle = { width: '100%', padding: '10px 12px', border: '1.5px solid var(--gray-light)', fontSize: 14, fontFamily: 'Inter, sans-serif', outline: 'none', borderRadius: 2, color: 'var(--text)', background: 'white' };
  const labelStyle = { display: 'block', fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gray-dark)', marginBottom: 6 };
  const groupStyle = { marginBottom: '1.25rem' };
  const sectionStyle = { background: 'white', border: '1px solid var(--gray-light)', padding: '1.75rem', borderRadius: 4, marginBottom: '1.25rem' };

  return (
    <div style={{ paddingTop: 110, minHeight: '100vh', background: 'var(--off-white)', padding: '8rem 1.5rem 4rem' }}>
      <div style={{ maxWidth: 780, margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--navy)', marginBottom: '0.5rem' }}>{title}</h1>
        <p style={{ color: 'var(--gray-mid)', fontSize: 14, marginBottom: '2rem' }}>Fill in your hotel details. All fields marked * are required.</p>

        <form onSubmit={handleSubmit}>
          {/* Basic info */}
          <div style={sectionStyle}>
            <h3 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--navy)', marginBottom: '1.25rem' }}>Basic Information</h3>
            <div style={groupStyle}><label style={labelStyle}>Hotel Name *</label><input style={inputStyle} value={form.name} onChange={e => set('name', e.target.value)} required /></div>
            <div style={groupStyle}><label style={labelStyle}>Description *</label><textarea style={{ ...inputStyle, minHeight: 100, resize: 'vertical' }} value={form.description} onChange={e => set('description', e.target.value)} required /></div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={groupStyle}>
                <label style={labelStyle}>Property Category *</label>
                <select style={{ ...inputStyle, appearance: 'none' }} value={form.category} onChange={e => set('category', e.target.value)} required>
                  <option value="">Select category</option>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
                </select>
              </div>
              <div style={groupStyle}><label style={labelStyle}>Price Per Night (₹) *</label><input type="number" style={inputStyle} value={form.pricePerNight} onChange={e => set('pricePerNight', e.target.value)} min={0} required /></div>
              <div style={groupStyle}><label style={labelStyle}>Max Guests</label><input type="number" style={inputStyle} value={form.maxGuests} onChange={e => set('maxGuests', e.target.value)} min={1} /></div>
              <div style={groupStyle}><label style={labelStyle}>Check-in Time</label><input style={inputStyle} value={form.checkInTime} onChange={e => set('checkInTime', e.target.value)} placeholder="14:00" /></div>
            </div>
          </div>

          {/* Location */}
          <div style={sectionStyle}>
            <h3 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--navy)', marginBottom: '1.25rem' }}>Location</h3>
            <div style={groupStyle}><label style={labelStyle}>Street Address *</label><input style={inputStyle} value={form.location.address} onChange={e => setLoc('address', e.target.value)} required /></div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
              <div style={groupStyle}><label style={labelStyle}>City *</label><input style={inputStyle} value={form.location.city} onChange={e => setLoc('city', e.target.value)} required /></div>
              <div style={groupStyle}><label style={labelStyle}>State *</label><input style={inputStyle} value={form.location.state} onChange={e => setLoc('state', e.target.value)} required /></div>
              <div style={groupStyle}><label style={labelStyle}>Pincode</label><input style={inputStyle} value={form.location.pincode} onChange={e => setLoc('pincode', e.target.value)} /></div>
            </div>
          </div>

          {/* Amenities */}
          <div style={sectionStyle}>
            <h3 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--navy)', marginBottom: '1.25rem' }}>Amenities</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
              {AMENITIES.map(a => (
                <label key={a} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, cursor: 'pointer', padding: '8px 10px', border: `1.5px solid ${form.amenities.includes(a) ? 'var(--navy)' : 'var(--gray-light)'}`, borderRadius: 2, background: form.amenities.includes(a) ? 'var(--sky)' : 'white', transition: 'all 0.15s' }}>
                  <input type="checkbox" checked={form.amenities.includes(a)} onChange={() => toggleAmenity(a)} style={{ accentColor: 'var(--navy)' }} />
                  {amenityLabels[a]}
                </label>
              ))}
            </div>
          </div>

          {/* Policies */}
          <div style={sectionStyle}>
            <h3 style={{ fontFamily: 'Playfair Display, serif', color: 'var(--navy)', marginBottom: '1.25rem' }}>Policies</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
              {[['smoking', 'Smoking Allowed'], ['pets', 'Pets Allowed'], ['parties', 'Parties Allowed']].map(([key, label]) => (
                <label key={key} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, cursor: 'pointer' }}>
                  <input type="checkbox" checked={form.policies[key]} onChange={e => setForm(f => ({ ...f, policies: { ...f.policies, [key]: e.target.checked } }))} style={{ accentColor: 'var(--navy)' }} />
                  {label}
                </label>
              ))}
            </div>
            <div style={{ marginTop: '1rem' }}>
              <label style={labelStyle}>Cancellation Policy</label>
              <select style={{ ...inputStyle, maxWidth: 260 }} value={form.policies.cancellation} onChange={e => setForm(f => ({ ...f, policies: { ...f.policies, cancellation: e.target.value } }))}>
                <option value="flexible">Flexible (Full refund 24h before)</option>
                <option value="moderate">Moderate (50% refund 5 days before)</option>
                <option value="strict">Strict (No refund)</option>
              </select>
            </div>
          </div>

          <button type="submit" className="btn btn-navy btn-lg" disabled={loading} style={{ width: '100%', justifyContent: 'center' }}>
            {loading ? 'Saving…' : title}
          </button>
        </form>
      </div>
    </div>
  );
}

const defaultForm = {
  name: '', description: '', category: '', pricePerNight: '',
  maxGuests: 2, checkInTime: '14:00', checkOutTime: '11:00',
  location: { address: '', city: '', state: '', country: 'India', pincode: '' },
  amenities: [],
  policies: { smoking: false, pets: false, parties: false, cancellation: 'moderate' },
  images: []
};

export function ListHotelPage() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (form) => {
    setLoading(true);
    try {
      await createHotel(form);
      toast.success('Hotel listed successfully! 🎉');
      navigate('/host/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to list hotel');
    } finally {
      setLoading(false);
    }
  };

  return <HotelForm initialData={defaultForm} onSubmit={handleSubmit} loading={loading} title="List Your Hotel" />;
}

export function EditHotelPage() {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    getHotelById(id).then(({ data }) => setHotel(data.hotel)).catch(() => navigate('/host/dashboard'));
  }, [id]);

  const handleSubmit = async (form) => {
    setLoading(true);
    try {
      await updateHotel(id, form);
      toast.success('Hotel updated successfully!');
      navigate('/host/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update hotel');
    } finally {
      setLoading(false);
    }
  };

  if (!hotel) return <div className="page-loader" style={{ paddingTop: 110 }}><div className="spinner" /></div>;

  const initialData = {
    name: hotel.name, description: hotel.description, category: hotel.category,
    pricePerNight: hotel.pricePerNight, maxGuests: hotel.maxGuests,
    checkInTime: hotel.checkInTime, checkOutTime: hotel.checkOutTime,
    location: hotel.location, amenities: hotel.amenities || [],
    policies: hotel.policies || { smoking: false, pets: false, parties: false, cancellation: 'moderate' },
    images: hotel.images || []
  };

  return <HotelForm initialData={initialData} onSubmit={handleSubmit} loading={loading} title="Edit Hotel" />;
}

export default ListHotelPage;
