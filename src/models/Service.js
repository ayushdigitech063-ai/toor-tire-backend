const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    shortDescription: { type: String, required: true },
    description: { type: String, default: '' },
    priceFromCAD: { type: Number },
    durationMinutes: { type: Number },
    icon: { type: String, default: 'wrench' },
    features: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Service', serviceSchema);
