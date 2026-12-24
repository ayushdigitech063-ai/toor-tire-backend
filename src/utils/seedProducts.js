const mongoose = require('mongoose');
const env = require('../config/env');
const Category = require('../models/Category');
const Brand = require('../models/Brand');
const Product = require('../models/Product');

const CATEGORIES = [
  {
    name: 'Winter Tyres',
    slug: 'winter-tyres',
    description: 'Engineered for deep snow, ice, and sub-zero Canadian winter roads.',
    image: '/images/categories/winter-tyres.jpg',
  },
  {
    name: 'All-Weather Tyres',
    slug: 'all-weather-tyres',
    description: 'Year-round versatility with 3PMSF severe snow certification.',
    image: '/images/hero-bg.jpg',
  },
  {
    name: 'All-Season Tyres',
    slug: 'all-season-tyres',
    description: 'Quiet highway comfort, wet traction, and long tread life.',
    image: '/images/hero-bg.jpg',
  },
  {
    name: 'Truck & SUV Tyres',
    slug: 'truck-suv-tyres',
    description: 'Heavy-duty durability and load capacity for pickups and SUVs.',
    image: '/images/categories/truck-suv-tyres.jpg',
  },
];

const BRANDS = [
  { name: 'Michelin', slug: 'michelin', country: 'France', description: 'Premium performance and winter grip.' },
  { name: 'Bridgestone', slug: 'bridgestone', country: 'Japan', description: 'Blizzak winter and highway touring leaders.' },
  { name: 'Continental', slug: 'continental', country: 'Germany', description: 'Precision wet and snow braking.' },
  { name: 'Goodyear', slug: 'goodyear', country: 'USA', description: 'All-weather and truck durability.' },
];

const PRODUCTS_DATA = [
  // 4 Winter Tyres
  {
    name: 'Michelin X-Ice Snow',
    slug: 'michelin-x-ice-snow',
    sku: 'SEED-WIN-001',
    brandSlug: 'michelin',
    categorySlug: 'winter-tyres',
    season: 'winter',
    size: { width: 225, aspectRatio: 65, rimDiameter: 17, formatted: '225/65R17' },
    priceCAD: 229.99,
    originalPriceCAD: 254.99,
    stock: 24,
    images: ['/images/categories/winter-tyres.jpg'],
    description: 'Designed for severe Canadian winter conditions with lasting ice and snow grip.',
    isFeatured: true,
    rating: 4.9,
    reviewCount: 42,
  },
  {
    name: 'Bridgestone Blizzak WS90',
    slug: 'bridgestone-blizzak-ws90',
    sku: 'SEED-WIN-002',
    brandSlug: 'bridgestone',
    categorySlug: 'winter-tyres',
    season: 'winter',
    size: { width: 205, aspectRatio: 55, rimDiameter: 16, formatted: '205/55R16' },
    priceCAD: 189.99,
    stock: 32,
    images: ['/images/categories/winter-tyres.jpg'],
    description: 'Confident stopping power on ice and packed snow for sedans and crossovers.',
    isFeatured: true,
    rating: 4.8,
    reviewCount: 38,
  },
  {
    name: 'Continental VikingContact 7',
    slug: 'continental-vikingcontact-7',
    sku: 'SEED-WIN-003',
    brandSlug: 'continental',
    categorySlug: 'winter-tyres',
    season: 'winter',
    size: { width: 235, aspectRatio: 55, rimDiameter: 18, formatted: '235/55R18' },
    priceCAD: 244.99,
    stock: 16,
    images: ['/images/categories/winter-tyres.jpg'],
    description: 'PolarPlus compound for predictable handling on icy Canadian highways.',
    isFeatured: false,
    rating: 4.8,
    reviewCount: 21,
  },
  {
    name: 'Goodyear WinterCommand Ultra',
    slug: 'goodyear-wintercommand-ultra',
    sku: 'SEED-WIN-004',
    brandSlug: 'goodyear',
    categorySlug: 'winter-tyres',
    season: 'winter',
    size: { width: 215, aspectRatio: 60, rimDiameter: 17, formatted: '215/60R17' },
    priceCAD: 194.99,
    stock: 20,
    images: ['/images/categories/winter-tyres.jpg'],
    description: 'V-Tred technology evacuates slush and snow for reliable winter traction.',
    isFeatured: false,
    rating: 4.7,
    reviewCount: 19,
  },

  // 4 All-Weather Tyres
  {
    name: 'Michelin CrossClimate 2',
    slug: 'michelin-crossclimate-2',
    sku: 'SEED-AW-001',
    brandSlug: 'michelin',
    categorySlug: 'all-weather-tyres',
    season: 'all-weather',
    size: { width: 225, aspectRatio: 60, rimDiameter: 17, formatted: '225/60R17' },
    priceCAD: 239.99,
    originalPriceCAD: 259.99,
    stock: 28,
    images: ['/images/hero-bg.jpg'],
    description: '3PMSF-certified all-weather tyre built for year-round Canadian driving.',
    isFeatured: true,
    rating: 4.9,
    reviewCount: 54,
  },
  {
    name: 'Goodyear Assurance WeatherReady',
    slug: 'goodyear-assurance-weatherready',
    sku: 'SEED-AW-002',
    brandSlug: 'goodyear',
    categorySlug: 'all-weather-tyres',
    season: 'all-weather',
    size: { width: 215, aspectRatio: 55, rimDiameter: 17, formatted: '215/55R17' },
    priceCAD: 209.99,
    stock: 18,
    images: ['/images/hero-bg.jpg'],
    description: 'Weather Reactive Technology adapts to wet, dry, and snowy roads.',
    isFeatured: false,
    rating: 4.7,
    reviewCount: 29,
  },
  {
    name: 'Bridgestone WeatherPeak',
    slug: 'bridgestone-weatherpeak',
    sku: 'SEED-AW-003',
    brandSlug: 'bridgestone',
    categorySlug: 'all-weather-tyres',
    season: 'all-weather',
    size: { width: 235, aspectRatio: 65, rimDiameter: 18, formatted: '235/65R18' },
    priceCAD: 224.99,
    stock: 22,
    images: ['/images/hero-bg.jpg'],
    description: 'Long-lasting touring comfort with severe snow service certification.',
    isFeatured: false,
    rating: 4.8,
    reviewCount: 25,
  },
  {
    name: 'Continental AllSeasonContact',
    slug: 'continental-allseasoncontact',
    sku: 'SEED-AW-004',
    brandSlug: 'continental',
    categorySlug: 'all-weather-tyres',
    season: 'all-weather',
    size: { width: 205, aspectRatio: 60, rimDiameter: 16, formatted: '205/60R16' },
    priceCAD: 184.99,
    stock: 14,
    images: ['/images/hero-bg.jpg'],
    description: 'Balanced year-round grip with low rolling resistance.',
    isFeatured: false,
    rating: 4.6,
    reviewCount: 15,
  },

  // 4 All-Season Tyres
  {
    name: 'Michelin Defender 2',
    slug: 'michelin-defender-2',
    sku: 'SEED-AS-001',
    brandSlug: 'michelin',
    categorySlug: 'all-season-tyres',
    season: 'all-season',
    size: { width: 215, aspectRatio: 65, rimDiameter: 16, formatted: '215/65R16' },
    priceCAD: 199.99,
    stock: 30,
    images: ['/images/hero-bg.jpg'],
    description: 'Extended tread life and quiet highway comfort for sedans and CUVs.',
    isFeatured: true,
    rating: 4.8,
    reviewCount: 33,
  },
  {
    name: 'Continental TrueContact Tour',
    slug: 'continental-truecontact-tour',
    sku: 'SEED-AS-002',
    brandSlug: 'continental',
    categorySlug: 'all-season-tyres',
    season: 'all-season',
    size: { width: 225, aspectRatio: 45, rimDiameter: 18, formatted: '225/45R18' },
    priceCAD: 189.99,
    stock: 20,
    images: ['/images/hero-bg.jpg'],
    description: 'EcoPlus Technology for wet braking and fuel efficiency.',
    isFeatured: false,
    rating: 4.7,
    reviewCount: 24,
  },
  {
    name: 'Bridgestone Turanza QuietTrack',
    slug: 'bridgestone-turanza-quiettrack',
    sku: 'SEED-AS-003',
    brandSlug: 'bridgestone',
    categorySlug: 'all-season-tyres',
    season: 'all-season',
    size: { width: 235, aspectRatio: 50, rimDiameter: 18, formatted: '235/50R18' },
    priceCAD: 214.99,
    stock: 18,
    images: ['/images/hero-bg.jpg'],
    description: 'Quiet, refined touring ride with dependable wet-weather control.',
    isFeatured: false,
    rating: 4.7,
    reviewCount: 18,
  },
  {
    name: 'Goodyear Assurance MaxLife',
    slug: 'goodyear-assurance-maxlife',
    sku: 'SEED-AS-004',
    brandSlug: 'goodyear',
    categorySlug: 'all-season-tyres',
    season: 'all-season',
    size: { width: 205, aspectRatio: 55, rimDiameter: 16, formatted: '205/55R16' },
    priceCAD: 169.99,
    stock: 26,
    images: ['/images/hero-bg.jpg'],
    description: 'Built-in wear gauge and reliable everyday all-season traction.',
    isFeatured: false,
    rating: 4.6,
    reviewCount: 22,
  },

  // 4 Truck & SUV Tyres
  {
    name: 'Bridgestone Dueler A/T Revo 3',
    slug: 'bridgestone-dueler-at-revo-3',
    sku: 'SEED-TRK-001',
    brandSlug: 'bridgestone',
    categorySlug: 'truck-suv-tyres',
    season: 'truck-suv',
    size: { width: 265, aspectRatio: 70, rimDiameter: 17, formatted: '265/70R17' },
    priceCAD: 269.99,
    originalPriceCAD: 294.99,
    stock: 20,
    images: ['/images/categories/truck-suv-tyres.jpg'],
    description: 'All-terrain traction and highway stability for Canadian pickups and SUVs.',
    isFeatured: true,
    rating: 4.8,
    reviewCount: 31,
  },
  {
    name: 'Goodyear Wrangler DuraTrac',
    slug: 'goodyear-wrangler-duratrac',
    sku: 'SEED-TRK-002',
    brandSlug: 'goodyear',
    categorySlug: 'truck-suv-tyres',
    season: 'truck-suv',
    size: { width: 275, aspectRatio: 65, rimDiameter: 18, formatted: '275/65R18' },
    priceCAD: 289.99,
    stock: 16,
    images: ['/images/categories/truck-suv-tyres.jpg'],
    description: 'Rugged TractiveGroove Technology for mud, gravel, and deep snow.',
    isFeatured: false,
    rating: 4.9,
    reviewCount: 44,
  },
  {
    name: 'Michelin LTX M/S2',
    slug: 'michelin-ltx-ms2',
    sku: 'SEED-TRK-003',
    brandSlug: 'michelin',
    categorySlug: 'truck-suv-tyres',
    season: 'truck-suv',
    size: { width: 275, aspectRatio: 55, rimDiameter: 20, formatted: '275/55R20' },
    priceCAD: 299.99,
    stock: 14,
    images: ['/images/categories/truck-suv-tyres.jpg'],
    description: 'Commercial-grade longevity and confident wet braking for full-size SUVs.',
    isFeatured: false,
    rating: 4.8,
    reviewCount: 27,
  },
  {
    name: 'Continental TerrainContact A/T',
    slug: 'continental-terraincontact-at',
    sku: 'SEED-TRK-004',
    brandSlug: 'continental',
    categorySlug: 'truck-suv-tyres',
    season: 'truck-suv',
    size: { width: 255, aspectRatio: 70, rimDiameter: 18, formatted: '255/70R18' },
    priceCAD: 254.99,
    stock: 18,
    images: ['/images/categories/truck-suv-tyres.jpg'],
    description: 'Balanced off-road durability with quiet on-road manners.',
    isFeatured: false,
    rating: 4.7,
    reviewCount: 19,
  },
];

async function seedProducts() {
  try {
    await mongoose.connect(env.mongodbUri);

    const categoryMap = {};
    for (const cat of CATEGORIES) {
      const doc = await Category.findOneAndUpdate(
        { slug: cat.slug },
        cat,
        { upsert: true, new: true }
      );
      categoryMap[cat.slug] = doc._id;
    }

    const brandMap = {};
    for (const brand of BRANDS) {
      const doc = await Brand.findOneAndUpdate(
        { slug: brand.slug },
        brand,
        { upsert: true, new: true }
      );
      brandMap[brand.slug] = doc._id;
    }

    for (const item of PRODUCTS_DATA) {
      const { brandSlug, categorySlug, ...rest } = item;
      await Product.findOneAndUpdate(
        { sku: item.sku },
        {
          ...rest,
          brand: brandMap[brandSlug],
          category: categoryMap[categorySlug],
        },
        { upsert: true, new: true }
      );
    }

    console.log('Seeded 4 categories, 4 brands, and 16 Canadian tyres (4 per category).');
  } catch (error) {
    console.error('Failed to seed products:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedProducts();
