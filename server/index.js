const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
let dbReady = false;

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/hotels', require('./routes/hotelRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'ComfortZone API is running',
    database: dbReady ? 'connected' : 'connecting'
  });
});

app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'ComfortZone API is running',
    database: dbReady ? 'connected' : 'connecting'
  });
});

const clientBuildPath = path.join(__dirname, '..', 'src', 'build');
if (fs.existsSync(path.join(clientBuildPath, 'index.html'))) {
  app.use(express.static(clientBuildPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(clientBuildPath, 'index.html'));
  });
}

app.use('*', (req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
const HOST = '0.0.0.0';

const startServer = async () => {
  app.listen(PORT, HOST, () => {
    console.log(`ComfortZone Server running on http://${HOST}:${PORT}`);
    console.log(`API available at http://localhost:${PORT}/api`);
  });

  try {
    await connectDB();
    dbReady = true;
  } catch (error) {
    console.error(`MongoDB startup connection failed: ${error.message}`);
  }
};

startServer();
