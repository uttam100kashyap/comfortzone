import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { SearchProvider } from './context/SearchContext';

import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import AuthModals from './components/auth/AuthModals';

import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import HotelDetailPage from './pages/HotelDetailPage';
import BookingPage from './pages/BookingPage';
import BookingConfirmPage from './pages/BookingConfirmPage';
import ProfilePage from './pages/ProfilePage';
import MyBookingsPage from './pages/MyBookingsPage';
import HostDashboardPage from './pages/HostDashboardPage';
import ListHotelPage from './pages/ListHotelPage';
import EditHotelPage from './pages/EditHotelPage';
import NotFoundPage from './pages/NotFoundPage';
import PrivateRoute from './components/common/PrivateRoute';
import HostRoute from './components/common/HostRoute';

function App() {
  return (
    <AuthProvider>
      <SearchProvider>
        <Router>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: { fontFamily: 'Inter, sans-serif', fontSize: '14px' }
            }}
          />
          <Navbar />
          <AuthModals />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/hotels" element={<SearchPage />} />
              <Route path="/hotels/:id" element={<HotelDetailPage />} />

              <Route path="/booking/:hotelId" element={
                <PrivateRoute><BookingPage /></PrivateRoute>
              } />
              <Route path="/booking/confirm/:bookingId" element={
                <PrivateRoute><BookingConfirmPage /></PrivateRoute>
              } />

              <Route path="/profile" element={
                <PrivateRoute><ProfilePage /></PrivateRoute>
              } />
              <Route path="/my-bookings" element={
                <PrivateRoute><MyBookingsPage /></PrivateRoute>
              } />

              <Route path="/host/dashboard" element={
                <HostRoute><HostDashboardPage /></HostRoute>
              } />
              <Route path="/host/list-hotel" element={
                <HostRoute><ListHotelPage /></HostRoute>
              } />
              <Route path="/host/edit/:id" element={
                <HostRoute><EditHotelPage /></HostRoute>
              } />

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </Router>
      </SearchProvider>
    </AuthProvider>
  );
}

export default App;
