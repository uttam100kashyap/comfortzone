// Format currency
export const formatCurrency = (amount, currency = 'INR') => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0
  }).format(amount);
};

// Calculate nights between dates
export const calcNights = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return 0;
  const diff = new Date(checkOut) - new Date(checkIn);
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
};

// Format date
export const formatDate = (date) => {
  if (!date) return '';
  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric'
  });
};

// Truncate text
export const truncate = (str, n) => str?.length > n ? str.substr(0, n - 1) + '…' : str;

// Get star display
export const getStars = (rating) => {
  const full = Math.floor(rating);
  const stars = [];
  for (let i = 0; i < 5; i++) {
    stars.push(i < full ? 'full' : 'empty');
  }
  return stars;
};

// Amenity labels
export const amenityLabels = {
  wifi: 'Free WiFi',
  parking: 'Parking',
  pool: 'Swimming Pool',
  gym: 'Gym',
  spa: 'Spa',
  restaurant: 'Restaurant',
  bar: 'Bar',
  breakfast: 'Breakfast Included',
  ac: 'Air Conditioning',
  tv: 'Smart TV',
  laundry: 'Laundry',
  concierge: 'Concierge',
  roomservice: 'Room Service',
  conference: 'Conference Room',
  'pet-friendly': 'Pet Friendly',
  'airport-shuttle': 'Airport Shuttle'
};

// Amenity icons (emoji fallbacks)
export const amenityIcons = {
  wifi: '📶', parking: '🅿️', pool: '🏊', gym: '🏋️', spa: '💆',
  restaurant: '🍽️', bar: '🍸', breakfast: '🍳', ac: '❄️', tv: '📺',
  laundry: '👕', concierge: '🛎️', roomservice: '🛏️', conference: '💼',
  'pet-friendly': '🐾', 'airport-shuttle': '🚌'
};

// Category labels
export const categoryLabels = {
  luxury: 'Luxury', boutique: 'Boutique', budget: 'Budget',
  resort: 'Resort', business: 'Business', heritage: 'Heritage', villa: 'Villa'
};

// Build image placeholder gradient based on index
export const hotelGradients = [
  'linear-gradient(135deg, #0A2342 0%, #1E4080 100%)',
  'linear-gradient(135deg, #1A3A6A 0%, #0D2040 100%)',
  'linear-gradient(135deg, #163358 0%, #1A4070 100%)',
  'linear-gradient(135deg, #0F2D52 0%, #1B3E6A 100%)',
  'linear-gradient(135deg, #122E52 0%, #1C4070 100%)',
  'linear-gradient(135deg, #0A2342 0%, #1A3D6A 100%)',
];
