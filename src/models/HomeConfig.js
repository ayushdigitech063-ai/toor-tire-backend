const mongoose = require('mongoose');

const heroSlideSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    eyebrow: { type: String, default: '' },
    titleTop: { type: String, default: '' },
    titleBottom: { type: String, default: '' },
    image: { type: String, default: '/images/hero-bg.jpg' },
    ctaLabel: { type: String, default: 'Shop All Tires' },
    ctaHref: { type: String, default: '/shop' },
  },
  { _id: false }
);

const bentoItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    desc: { type: String, default: '' },
    image: { type: String, default: '/images/hero-bg.jpg' },
    href: { type: String, default: '/shop' },
  },
  { _id: false }
);

const catalogueTyreSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    badge: { type: String, default: '' },
    tagline: { type: String, default: '' },
    images: [{ type: String }],
    href: { type: String, default: '/shop' },
  },
  { _id: false }
);

const brandSeriesSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    brand: { type: String, required: true },
    title: { type: String, default: '' },
    subtitle: { type: String, default: '' },
    bannerImage: { type: String, default: '/images/hero-bg.jpg' },
    href: { type: String, default: '/shop' },
    tyres: [catalogueTyreSchema],
  },
  { _id: false }
);

const locationItemSchema = new mongoose.Schema(
  {
    city: { type: String, required: true },
    province: { type: String, default: '' },
    phone: { type: String, default: '(416) 555-0142' },
    exactAddress: { type: String, default: '' },
    href: { type: String, default: '/cities' },
    note: { type: String, default: '' },
  },
  { _id: false }
);

const socialPostSchema = new mongoose.Schema(
  {
    image: { type: String, default: '/images/hero-bg.jpg' },
    caption: { type: String, default: '' },
    platform: { type: String, default: 'Instagram' },
    link: { type: String, default: 'https://instagram.com' },
  },
  { _id: false }
);

const homeConfigSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'default', unique: true },
    offerText: { type: String, default: 'Canada-Wide Shipping Available' },
    offerEnabled: { type: Boolean, default: true },
    shippingText: { type: String, default: 'Canada-Wide Shipping Available' },
    supportText: { type: String, default: 'Customer Support: Mon–Sat' },
    heroSlides: [heroSlideSchema],
    marqueeItems: [{ type: String }],
    bentoStatement: { type: String, default: 'Drive with confidence, no matter the condition.' },
    bentoItems: [bentoItemSchema],
    brandSeries: [brandSeriesSchema],
    locations: [locationItemSchema],
    socialPosts: [socialPostSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('HomeConfig', homeConfigSchema);
