const Booking = require('../models/Booking');
const Hotel = require('../models/Hotel');

// @route POST /api/bookings
exports.createBooking = async (req, res) => {
  try {
    const { hotelId, roomType, checkIn, checkOut, guests, rooms, guestDetails } = req.body;

    const hotel = await Hotel.findById(hotelId);
    if (!hotel) return res.status(404).json({ success: false, message: 'Hotel not found' });

    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const totalNights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));

    if (totalNights < 1) {
      return res.status(400).json({ success: false, message: 'Check-out must be after check-in' });
    }

    const pricePerNight = hotel.pricePerNight;
    const subtotal = pricePerNight * totalNights * (rooms || 1);
    const taxes = Math.round(subtotal * 0.18);
    const totalAmount = subtotal + taxes;

    const booking = await Booking.create({
      hotel: hotelId,
      user: req.user._id,
      roomType,
      checkIn: checkInDate,
      checkOut: checkOutDate,
      guests,
      rooms: rooms || 1,
      pricePerNight,
      totalNights,
      subtotal,
      taxes,
      totalAmount,
      guestDetails: guestDetails || { name: req.user.name, email: req.user.email }
    });

    await booking.populate('hotel', 'name location images');
    res.status(201).json({ success: true, message: 'Booking confirmed!', booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route GET /api/bookings/my
exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('hotel', 'name location images pricePerNight rating')
      .sort({ createdAt: -1 });
    res.json({ success: true, bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route GET /api/bookings/host
exports.getHostBookings = async (req, res) => {
  try {
    const hotels = await Hotel.find({ host: req.user._id }).select('_id');
    const hotelIds = hotels.map(h => h._id);
    const bookings = await Booking.find({ hotel: { $in: hotelIds } })
      .populate('hotel', 'name location')
      .populate('user', 'name email phone')
      .sort({ createdAt: -1 });
    res.json({ success: true, bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route GET /api/bookings/:id
exports.getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('hotel', 'name location images checkInTime checkOutTime')
      .populate('user', 'name email phone');

    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });

    if (booking.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    res.json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route PUT /api/bookings/:id/cancel
exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });

    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({ success: false, message: 'Booking already cancelled' });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.json({ success: true, message: 'Booking cancelled successfully', booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
