const jwt = require('jsonwebtoken');
const User = require('../models/User');

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const isRetryableMongoError = (error) => {
  if (!error?.message) return false;

  return (
    error.message.includes('SSL routines') ||
    error.message.includes('Client network socket') ||
    error.message.includes('ECONNRESET') ||
    error.message.includes('connection') ||
    error.message.includes('buffering timed out')
  );
};

const withDbRetry = async (operation, attempts = 4) => {
  let lastError;

  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;

      if (!isRetryableMongoError(error) || attempt === attempts) {
        throw error;
      }

      await sleep(1200);
    }
  }

  throw lastError;
};

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// @route POST /api/auth/register
exports.register = async (req, res) => {
  try {
    const name = req.body.name?.trim();
    const email = req.body.email?.trim().toLowerCase();
    const password = req.body.password;
    const phone = req.body.phone?.trim();
    const { role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email and password are required' });
    }

    const existing = await withDbRetry(() => User.findOne({ email }));
    if (existing) {
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }

    const user = await withDbRetry(() => User.create({
      name,
      email,
      password,
      phone,
      role: role === 'host' ? 'host' : 'user'
    }));

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: 'Account created successfully',
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        avatar: user.avatar
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();
    const password = req.body.password;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    const user = await withDbRetry(() => User.findOne({ email }).select('+password'));
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const token = generateToken(user._id);

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        avatar: user.avatar
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route GET /api/auth/me
exports.getMe = async (req, res) => {
  try {
    const user = await withDbRetry(() =>
      User.findById(req.user._id).populate('savedHotels', 'name location images pricePerNight rating')
    );
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route PUT /api/auth/profile
exports.updateProfile = async (req, res) => {
  try {
    const name = req.body.name?.trim();
    const phone = req.body.phone?.trim();
    const user = await withDbRetry(() =>
      User.findByIdAndUpdate(
        req.user._id,
        { name, phone },
        { new: true, runValidators: true }
      )
    );
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route PUT /api/auth/become-host
exports.becomeHost = async (req, res) => {
  try {
    const user = await withDbRetry(() =>
      User.findByIdAndUpdate(
        req.user._id,
        { role: 'host' },
        { new: true }
      )
    );
    res.json({ success: true, message: 'You are now a host!', user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
