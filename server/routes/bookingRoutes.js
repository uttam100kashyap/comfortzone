const express = require('express');
const router = express.Router();
const {
  createBooking, getMyBookings, getHostBookings,
  getBookingById, cancelBooking
} = require('../controllers/bookingController');
const { protect, hostOnly } = require('../middleware/auth');

router.post('/', protect, createBooking);
router.get('/my', protect, getMyBookings);
router.get('/host', protect, hostOnly, getHostBookings);
router.get('/:id', protect, getBookingById);
router.put('/:id/cancel', protect, cancelBooking);

module.exports = router;
