import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' }
});

// Attach token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('cz_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const register = (data) => API.post('/auth/register', data);
export const login = (data) => API.post('/auth/login', data);
export const getMe = () => API.get('/auth/me');
export const updateProfile = (data) => API.put('/auth/profile', data);
export const becomeHost = () => API.put('/auth/become-host');

// Hotels
export const getHotels = (params) => API.get('/hotels', { params });
export const getFeaturedHotels = () => API.get('/hotels/featured');
export const getHotelById = (id) => API.get(`/hotels/${id}`);
export const createHotel = (data) => API.post('/hotels', data);
export const updateHotel = (id, data) => API.put(`/hotels/${id}`, data);
export const deleteHotel = (id) => API.delete(`/hotels/${id}`);
export const getMyListings = (status = 'active') => API.get('/hotels/host/my-listings', { params: { status } });
export const addReview = (id, data) => API.post(`/hotels/${id}/reviews`, data);
export const saveHotel = (id) => API.post(`/hotels/${id}/save`);

// Bookings
export const createBooking = (data) => API.post('/bookings', data);
export const getMyBookings = () => API.get('/bookings/my');
export const getHostBookings = () => API.get('/bookings/host');
export const getBookingById = (id) => API.get(`/bookings/${id}`);
export const cancelBooking = (id) => API.put(`/bookings/${id}/cancel`);

export default API;
