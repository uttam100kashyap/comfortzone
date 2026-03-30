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

export const fallbackHotelPhotos = {
  luxury: [
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=80',
    'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1400&q=80'
  ],
  boutique: [
    'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80',
    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80'
  ],
  budget: [
    'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1400&q=80',
    'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=80'
  ],
  resort: [
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80',
    'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1400&q=80'
  ],
  business: [
    'https://images.unsplash.com/photo-1468824357306-a439d58ccb1c?auto=format&fit=crop&w=1400&q=80',
    'https://images.unsplash.com/photo-1455587734955-081b22074882?auto=format&fit=crop&w=1400&q=80'
  ],
  heritage: [
    'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1400&q=80',
    'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1400&q=80'
  ],
  villa: [
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80',
    'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1400&q=80'
  ],
  default: [
    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1400&q=80',
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80'
  ]
};

export const getFallbackHotelImage = (hotel, index = 0) => {
  const categoryPhotos = fallbackHotelPhotos[hotel?.category] || fallbackHotelPhotos.default;
  const citySeed = hotel?.location?.city ? hotel.location.city.length : 0;
  return categoryPhotos[(citySeed + index) % categoryPhotos.length];
};

export const getHotelGalleryImages = (hotel) => {
  if (hotel?.images?.length) {
    return hotel.images.map((image) => ({
      url: image.url,
      caption: image.caption || hotel.name
    }));
  }

  const categoryPhotos = fallbackHotelPhotos[hotel?.category] || fallbackHotelPhotos.default;
  return categoryPhotos.map((url, index) => ({
    url,
    caption: `${hotel?.name || 'ComfortZone stay'} preview ${index + 1}`
  }));
};
