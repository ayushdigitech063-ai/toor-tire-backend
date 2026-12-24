const mongoose = require('mongoose');
const env = require('../config/env');
const Product = require('../models/Product');

async function clearSeedProducts() {
  try {
    await mongoose.connect(env.mongodbUri);
    const result = await Product.deleteMany({ sku: { $regex: /^SEED-/ } });
    console.log(`Removed ${result.deletedCount} seeded products.`);
  } catch (error) {
    console.error('Failed to clear seeded products:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

clearSeedProducts();
