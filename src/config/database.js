const mongoose = require('mongoose');
const env = require('./env');

async function connectDatabase() {
  try {
    await mongoose.connect(env.mongodbUri);
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    if (env.nodeEnv === 'production') {
      process.exit(1);
    }
  }
}

module.exports = { connectDatabase };
