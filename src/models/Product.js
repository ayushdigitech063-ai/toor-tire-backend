const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    sku: { type: String, required: true, unique: true, trim: true },
    brand: { type: mongoose.Schema.Types.ObjectId, ref: 'Brand', required: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    subcategory: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', default: null },
    vehicleType: {
      type: String,
      enum: ['passenger-suv', 'truck-bus'],
      default: 'passenger-suv',
      index: true,
    },
    applications: [{ type: String }],
    positions: [{ type: String }],
    badges: [{ type: String }],
    season: {
      type: String,
      required: true,
      index: true,
      trim: true,
      lowercase: true,
    },
    size: {
      width: { type: Number, required: true, index: true },
      aspectRatio: { type: Number, required: true, index: true },
      rimDiameter: { type: Number, required: true, index: true },
      formatted: { type: String, required: true, index: true },
    },
    priceCAD: { type: Number, required: true, min: 0 },
    originalPriceCAD: { type: Number, min: 0 },
    stock: { type: Number, default: 0, min: 0 },
    availableCities: [{ type: String }],
    images: [{ type: String }],
    description: { type: String, default: '' },
    intendedUse: { type: String, default: '' },
    features: [{ type: String }],
    sizeVariants: [
      {
        size: { type: String, required: true },
        plyRating: { type: String, default: '' },
        treadDepth: { type: String, default: '' },
        loadIndex: { type: String, default: '' },
        maxLoad: { type: String, default: '' },
        isPopular: { type: Boolean, default: false },
      },
    ],
    specifications: {
      loadIndex: String,
      speedRating: String,
      treadDepth: String,
      warrantyKm: Number,
      snowflakeRated: { type: Boolean, default: false },
    },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0, min: 0 },
    isFeatured: { type: Boolean, default: false, index: true },
    compatibleVehicles: [
      {
        year: Number,
        make: String,
        model: String,
        trim: String,
      },
    ],
  },
  { timestamps: true }
);

productSchema.index({ name: 'text', 'size.formatted': 'text', description: 'text' });

module.exports = mongoose.model('Product', productSchema);
