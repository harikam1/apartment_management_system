const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // CHANGE 1: Use process.env.MONGO_URI instead of the 'db' variable
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected...');
  } catch (err) {
    console.error('❌ Connection Error:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;