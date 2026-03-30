const Hotel = require('../models/Hotel');
const User = require('../models/User');

// @route GET /api/hotels
exports.getHotels = async (req, res) => {
  try {
    const {
      city, checkIn, checkOut, guests, minPrice, maxPrice,
      category, amenities, sort, page = 1, limit = 12
    } = req.query;

    const query = { isActive: true };

    if (city) {
      query['location.city'] = { $regex: city, $options: 'i' };
    }
    if (minPrice || maxPrice) {
      query.pricePerNight = {};
      if (minPrice) query.pricePerNight.$gte = Number(minPrice);
      if (maxPrice) query.pricePerNight.$lte = Number(maxPrice);
    }
    if (category) query.category = category;
    if (amenities) {
      const arr = amenities.split(',');
      query.amenities = { $all: arr };
    }

    const sortOptions = {
      'price-asc': { pricePerNight: 1 },
      'price-desc': { pricePerNight: -1 },
      'rating': { rating: -1 },
      'newest': { createdAt: -1 }
    };
    const sortBy = sortOptions[sort] || { isFeatured: -1, rating: -1 };

    const skip = (page - 1) * limit;
    const total = await Hotel.countDocuments(query);
    const hotels = await Hotel.find(query)
      .populate('host', 'name avatar')
      .sort(sortBy)
      .skip(skip)
      .limit(Number(limit))
      .lean();

    res.json({
      success: true,
      count: hotels.length,
      total,
      pages: Math.ceil(total / limit),
      currentPage: Number(page),
      hotels
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route GET /api/hotels/featured
exports.getFeaturedHotels = async (req, res) => {
  try {
    const hotels = await Hotel.find({ isActive: true, isFeatured: true })
      .populate('host', 'name avatar')
      .limit(6)
      .lean();
    res.json({ success: true, hotels });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route GET /api/hotels/:id
exports.getHotelById = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id)
      .populate('host', 'name avatar email phone createdAt')
      .populate('reviews.user', 'name avatar');

    if (!hotel || !hotel.isActive) {
      return res.status(404).json({ success: false, message: 'Hotel not found' });
    }
    res.json({ success: true, hotel });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route POST /api/hotels
exports.createHotel = async (req, res) => {
  try {
    const hotel = await Hotel.create({ ...req.body, host: req.user._id });
    res.status(201).json({ success: true, message: 'Hotel listed successfully!', hotel });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route PUT /api/hotels/:id
exports.updateHotel = async (req, res) => {
  try {
    let hotel = await Hotel.findById(req.params.id);
    if (!hotel) return res.status(404).json({ success: false, message: 'Hotel not found' });

    if (hotel.host.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    hotel = await Hotel.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.json({ success: true, message: 'Hotel updated successfully', hotel });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route DELETE /api/hotels/:id
exports.deleteHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    if (!hotel) return res.status(404).json({ success: false, message: 'Hotel not found' });

    if (hotel.host.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    await Hotel.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ success: true, message: 'Hotel removed from listings' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route GET /api/hotels/host/my-listings
exports.getMyListings = async (req, res) => {
  try {
    const { status = 'active' } = req.query;
    const query = { host: req.user._id };

    if (status === 'active') {
      query.isActive = true;
    } else if (status === 'inactive') {
      query.isActive = false;
    }

    const hotels = await Hotel.find(query)
      .sort({ createdAt: -1 });
    res.json({ success: true, hotels });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route POST /api/hotels/:id/reviews
exports.addReview = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    if (!hotel) return res.status(404).json({ success: false, message: 'Hotel not found' });

    const alreadyReviewed = hotel.reviews.find(
      r => r.user.toString() === req.user._id.toString()
    );
    if (alreadyReviewed) {
      return res.status(400).json({ success: false, message: 'You have already reviewed this hotel' });
    }

    hotel.reviews.push({
      user: req.user._id,
      name: req.user.name,
      rating: Number(req.body.rating),
      comment: req.body.comment
    });
    hotel.calculateRating();
    await hotel.save();

    res.status(201).json({ success: true, message: 'Review added!', hotel });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route POST /api/hotels/:id/save
exports.saveHotel = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const hotelId = req.params.id;
    const index = user.savedHotels.indexOf(hotelId);
    if (index === -1) {
      user.savedHotels.push(hotelId);
    } else {
      user.savedHotels.splice(index, 1);
    }
    await user.save();
    res.json({ success: true, saved: index === -1, savedHotels: user.savedHotels });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
