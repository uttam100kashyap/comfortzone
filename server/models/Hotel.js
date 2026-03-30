const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: String,
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const hotelSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Hotel name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: [2000, 'Description cannot exceed 2000 characters']
  },
  host: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  category: {
    type: String,
    enum: ['luxury', 'boutique', 'budget', 'resort', 'business', 'heritage', 'villa'],
    required: true
  },
  location: {
    address: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    country: { type: String, required: true, default: 'India' },
    pincode: String,
    coordinates: {
      lat: Number,
      lng: Number
    }
  },
  pricePerNight: {
    type: Number,
    required: [true, 'Price per night is required'],
    min: [0, 'Price cannot be negative']
  },
  currency: {
    type: String,
    default: 'INR'
  },
  images: [{
    url: String,
    caption: String
  }],
  amenities: [{
    type: String,
    enum: [
      'wifi', 'parking', 'pool', 'gym', 'spa', 'restaurant', 'bar',
      'breakfast', 'ac', 'tv', 'laundry', 'concierge', 'roomservice',
      'conference', 'pet-friendly', 'airport-shuttle'
    ]
  }],
  rooms: [{
    type: { type: String, required: true },
    description: String,
    pricePerNight: Number,
    maxGuests: Number,
    beds: Number,
    bathrooms: Number,
    size: Number,
    available: { type: Boolean, default: true }
  }],
  maxGuests: { type: Number, default: 2 },
  checkInTime: { type: String, default: '14:00' },
  checkOutTime: { type: String, default: '11:00' },
  policies: {
    smoking: { type: Boolean, default: false },
    pets: { type: Boolean, default: false },
    parties: { type: Boolean, default: false },
    cancellation: {
      type: String,
      enum: ['flexible', 'moderate', 'strict'],
      default: 'moderate'
    }
  },
  reviews: [reviewSchema],
  rating: { type: Number, default: 0, min: 0, max: 5 },
  totalReviews: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

// Calculate average rating
hotelSchema.methods.calculateRating = function () {
  if (this.reviews.length === 0) {
    this.rating = 0;
    this.totalReviews = 0;
  } else {
    const avg = this.reviews.reduce((acc, r) => acc + r.rating, 0) / this.reviews.length;
    this.rating = Math.round(avg * 10) / 10;
    this.totalReviews = this.reviews.length;
  }
};

// Text search index
hotelSchema.index({ 'location.city': 'text', name: 'text', description: 'text' });
hotelSchema.index({ 'location.city': 1, pricePerNight: 1 });

module.exports = mongoose.model('Hotel', hotelSchema);
