const mongoose = require('mongoose');
const crypto = require('crypto');

const leadSchema = new mongoose.Schema(
  {
    leadId: {
      type: String,
      unique: true,
      default: () => `LEAD-${crypto.randomBytes(4).toString('hex').toUpperCase()}`,
    },
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    city: { type: String, default: 'Toronto', trim: true, index: true },
    province: { type: String, required: true, trim: true },
    postalCode: { type: String, required: true, uppercase: true, trim: true },
    vehicleYear: { type: String, trim: true },
    vehicleMake: { type: String, trim: true },
    vehicleModel: { type: String, trim: true },
    tireSize: { type: String, trim: true },
    interestedIn: { type: String, trim: true },
    source: {
      type: String,
      enum: ['hero', 'contact', 'product', 'tire-finder', 'service-booking'],
      default: 'contact',
    },
    message: { type: String, trim: true },
    consent: { type: Boolean, required: true },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'Qualified', 'Converted', 'Closed'],
      default: 'New',
      index: true,
    },
  },
  { timestamps: true }
);

leadSchema.index({ email: 1, createdAt: -1 });

module.exports = mongoose.model('Lead', leadSchema);
