import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { login, register } from '../../utils/api';
import { FiX, FiEye, FiEyeOff, FiMail, FiLock, FiUser, FiPhone } from 'react-icons/fi';
import toast from 'react-hot-toast';
import './AuthModals.css';

export default function AuthModals() {
  const { showLogin, setShowLogin, showSignup, setShowSignup, loginUser } = useAuth();

  if (!showLogin && !showSignup) return null;

  return (
    <>
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} onSwitch={() => { setShowLogin(false); setShowSignup(true); }} loginUser={loginUser} />}
      {showSignup && <SignupModal onClose={() => setShowSignup(false)} onSwitch={() => { setShowSignup(false); setShowLogin(true); }} loginUser={loginUser} />}
    </>
  );
}

function LoginModal({ onClose, onSwitch, loginUser }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await login({
        email: form.email.trim().toLowerCase(),
        password: form.password
      });
      loginUser(data.user, data.token);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box auth-modal">
        <div className="auth-modal-header">
          <div>
            <h2 className="auth-title">Welcome back</h2>
            <p className="auth-sub">Sign in to your ComfortZone account</p>
          </div>
          <button className="modal-close" onClick={onClose}><FiX size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div className="input-icon-wrap">
              <FiMail className="input-icon" size={15} />
              <input type="email" className="form-input input-with-icon" placeholder="you@example.com"
                value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <div className="input-icon-wrap">
              <FiLock className="input-icon" size={15} />
              <input type={showPwd ? 'text' : 'password'} className="form-input input-with-icon input-with-icon-right"
                placeholder="Your password" value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })} required />
              <button type="button" className="input-icon-right" onClick={() => setShowPwd(!showPwd)}>
                {showPwd ? <FiEyeOff size={15} /> : <FiEye size={15} />}
              </button>
            </div>
          </div>
          <button type="submit" className="btn btn-navy btn-full btn-lg" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <div className="auth-switch">
          Don't have an account? <button onClick={onSwitch}>Create one free</button>
        </div>
      </div>
    </div>
  );
}

function SignupModal({ onClose, onSwitch, loginUser }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', role: 'user' });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      const { data } = await register({
        ...form,
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim()
      });
      loginUser(data.user, data.token);
      toast.success('Account created! Welcome to ComfortZone 🏨');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box auth-modal">
        <div className="auth-modal-header">
          <div>
            <h2 className="auth-title">Create your account</h2>
            <p className="auth-sub">Join thousands of travellers on ComfortZone</p>
          </div>
          <button className="modal-close" onClick={onClose}><FiX size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <div className="input-icon-wrap">
              <FiUser className="input-icon" size={15} />
              <input type="text" className="form-input input-with-icon" placeholder="John Doe"
                value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div className="input-icon-wrap">
              <FiMail className="input-icon" size={15} />
              <input type="email" className="form-input input-with-icon" placeholder="you@example.com"
                value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Phone (optional)</label>
            <div className="input-icon-wrap">
              <FiPhone className="input-icon" size={15} />
              <input type="tel" className="form-input input-with-icon" placeholder="+91 98765 43210"
                value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <div className="input-icon-wrap">
              <FiLock className="input-icon" size={15} />
              <input type={showPwd ? 'text' : 'password'} className="form-input input-with-icon input-with-icon-right"
                placeholder="Min. 6 characters" value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })} required />
              <button type="button" className="input-icon-right" onClick={() => setShowPwd(!showPwd)}>
                {showPwd ? <FiEyeOff size={15} /> : <FiEye size={15} />}
              </button>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">I want to</label>
            <div className="role-options">
              <label className={`role-option ${form.role === 'user' ? 'active' : ''}`}>
                <input type="radio" value="user" checked={form.role === 'user'} onChange={() => setForm({ ...form, role: 'user' })} />
                <span>🧳 Book Hotels</span>
              </label>
              <label className={`role-option ${form.role === 'host' ? 'active' : ''}`}>
                <input type="radio" value="host" checked={form.role === 'host'} onChange={() => setForm({ ...form, role: 'host' })} />
                <span>🏨 List My Hotel</span>
              </label>
            </div>
          </div>
          <button type="submit" className="btn btn-navy btn-full btn-lg" disabled={loading}>
            {loading ? 'Creating account…' : 'Create Free Account'}
          </button>
          <p className="auth-terms">By creating an account you agree to our <a href="#">Terms</a> and <a href="#">Privacy Policy</a>.</p>
        </form>

        <div className="auth-switch">
          Already have an account? <button onClick={onSwitch}>Sign in</button>
        </div>
      </div>
    </div>
  );
}
