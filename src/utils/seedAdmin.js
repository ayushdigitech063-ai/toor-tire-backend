const mongoose = require('mongoose');
const env = require('../config/env');
const User = require('../models/User');

async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL || 'admin@toortire.ca';
  const password = process.env.ADMIN_PASSWORD || 'ToorAdmin@2026';

  try {
    await mongoose.connect(env.mongodbUri);
    const existing = await User.findOne({ email });

    if (existing) {
      console.log(`Admin user already exists: ${email}`);
    } else {
      await User.create({
        name: 'TOOR TIRE Admin',
        email,
        password,
        role: 'admin',
      });
      console.log(`Admin user created successfully: ${email}`);
    }
  } catch (error) {
    console.error('Failed to seed admin:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedAdmin();
