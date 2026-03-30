const mongoose = require('mongoose');

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const connectDB = async () => {
  const options = {
    family: 4,
    serverSelectionTimeoutMS: 10000,
    // Local Windows workaround for the current Atlas TLS handshake issue on this machine.
    tlsAllowInvalidCertificates: true,
    tlsAllowInvalidHostnames: true
  };

  let lastError;

  for (let attempt = 1; attempt <= 5; attempt += 1) {
    try {
      const conn = await mongoose.connect(process.env.MONGO_URI, options);
      console.log(`MongoDB Connected: ${conn.connection.host}`);
      return conn;
    } catch (error) {
      lastError = error;
      console.error(`MongoDB connection attempt ${attempt} failed: ${error.message}`);
      if (attempt < 5) {
        await sleep(2000);
      }
    }
  }

  console.error(`MongoDB Connection Error: ${lastError.message}`);
  process.exit(1);
};

module.exports = connectDB;
