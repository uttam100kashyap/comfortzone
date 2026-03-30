const express = require('express');
const router = express.Router();
const {
  getHotels, getFeaturedHotels, getHotelById,
  createHotel, updateHotel, deleteHotel,
  getMyListings, addReview, saveHotel
} = require('../controllers/hotelController');
const { protect, hostOnly } = require('../middleware/auth');

router.get('/', getHotels);
router.get('/featured', getFeaturedHotels);
router.get('/host/my-listings', protect, hostOnly, getMyListings);
router.get('/:id', getHotelById);

router.post('/', protect, hostOnly, createHotel);
router.put('/:id', protect, hostOnly, updateHotel);
router.delete('/:id', protect, hostOnly, deleteHotel);

router.post('/:id/reviews', protect, addReview);
router.post('/:id/save', protect, saveHotel);

module.exports = router;
