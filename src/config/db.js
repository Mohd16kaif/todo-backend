// Handles connecting to MongoDB Atlas using the connection string from .env
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected successfully');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    // Exit the process if we can't connect to the DB - no point running without it
    process.exit(1);
  }
};

module.exports = connectDB;
