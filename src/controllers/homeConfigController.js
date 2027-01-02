const crypto = require('crypto');
const HomeConfig = require('../models/HomeConfig');

const DEFAULT_HOME_CONFIG = {
  key: 'default',
  heroSlides: [
    {
      id: 'performance',
      eyebrow: 'PRECISION ENGINEERED FOR CANADA',
      titleTop: 'DRIVE WITH',
      titleBottom: 'CONFIDENCE',
      image: '/images/hero-bg.jpg',
      ctaLabel: 'Shop All Tires',
      ctaHref: '/shop',
    },
    {
      id: 'winter',
      eyebrow: '3PMSF SEVERE SNOW RATED',
      titleTop: 'MASTER THE',
      titleBottom: 'WINTER ROADS',
      image: '/images/categories/winter-tyres.jpg',
      ctaLabel: 'Explore Winter Tires',
      ctaHref: '/winter-tyres',
    },
    {
      id: 'truck',
      eyebrow: 'HEAVY-DUTY & ALL-TERRAIN',
      titleTop: 'BUILT FOR',
      titleBottom: 'TRUCK & SUV',
      image: '/images/categories/truck-suv-tyres.jpg',
      ctaLabel: 'Shop Truck & SUV',
      ctaHref: '/truck-suv-tyres',
    },
  ],
  marqueeItems: [
    'WANLI AUTHORIZED IMPORTER',
    '11R22.5 IN STOCK',
    '11R24.5 IN STOCK',
    'DIRECT FACTORY IMPORT',
    'FLEET & DEALER PRICING',
    'SHIPS ACROSS CANADA',
  ],
  bentoStatement: 'Drive with confidence, no matter the condition.',
  bentoItems: [
    {
      name: 'Weatherflex GT',
      desc: 'All-climate Confidence',
      image: '/images/hero-bg.jpg',
      href: '/all-weather-tyres',
    },
    {
      name: 'Winter i*cept evo4',
      desc: 'Take Control. All Winter. Every Mile.',
      image: '/images/categories/winter-tyres.jpg',
      href: '/winter-tyres',
    },
    {
      name: 'Dynapro AT2 Xtreme',
      desc: 'Tough in all terrains',
      image: '/images/categories/truck-suv-tyres.jpg',
      href: '/truck-suv-tyres',
    },
    {
      name: 'iON i*cept',
      desc: 'EVolutionized to perform more in winter',
      image: '/images/categories/winter-tyres.jpg',
      href: '/winter-tyres',
    },
    {
      name: 'KINERGY XP',
      desc: 'Premium All-Season Control and Comfort',
      image: '/images/hero-bg.jpg',
      href: '/all-season-tyres',
    },
    {
      name: 'Dynapro HT2',
      desc: 'Redefined year-round comfort and durability',
      image: '/images/categories/truck-suv-tyres.jpg',
      href: '/truck-suv-tyres',
    },
    {
      name: 'SMART Flex DL12',
      desc: 'Longer mileage & high-traction commercial tyre',
      image: '/images/categories/truck-suv-tyres.jpg',
      href: '/truck-suv-tyres',
    },
  ],
  brandSeries: [
    {
      id: 'winter',
      brand: 'TOOR WINTER',
      title: 'i*cept Winter Series',
      subtitle: 'Engineered for deep snow, ice, and sub-zero Canadian highways.',
      bannerImage: '/images/categories/winter-tyres.jpg',
      href: '/winter-tyres',
      tyres: [
        {
          name: 'Winter i*cept evo3',
          badge: '3PMSF',
          tagline: 'Superior snow braking and wet-road stability',
          images: ['/images/categories/winter-tyres.jpg', '/images/hero-bg.jpg'],
          href: '/winter-tyres',
        },
        {
          name: 'Winter i*cept X',
          badge: 'SUV',
          tagline: 'Built for heavy SUVs in extreme winter conditions',
          images: ['/images/categories/winter-tyres.jpg', '/images/categories/truck-suv-tyres.jpg'],
          href: '/winter-tyres',
        },
        {
          name: 'Winter i*pike RS2',
          badge: 'STUDDABLE',
          tagline: 'Maximum ice grip for northern Canadian winters',
          images: ['/images/categories/winter-tyres.jpg', '/images/hero-bg.jpg'],
          href: '/winter-tyres',
        },
      ],
    },
    {
      id: 'all-weather',
      brand: 'TOOR ALL-WEATHER',
      title: 'Kinergy 4S2 Series',
      subtitle: 'One tyre for all four seasons with severe snow certification.',
      bannerImage: '/images/hero-bg.jpg',
      href: '/all-weather-tyres',
      tyres: [
        {
          name: 'Kinergy 4S2',
          badge: '4-SEASON',
          tagline: 'Balanced year-round performance without seasonal swaps',
          images: ['/images/hero-bg.jpg', '/images/categories/winter-tyres.jpg'],
          href: '/all-weather-tyres',
        },
        {
          name: 'Kinergy 4S2 X',
          badge: 'SUV',
          tagline: 'All-weather confidence for crossovers and SUVs',
          images: ['/images/hero-bg.jpg', '/images/categories/truck-suv-tyres.jpg'],
          href: '/all-weather-tyres',
        },
        {
          name: 'Kinergy PT',
          badge: 'TOURING',
          tagline: 'Long tread life and quiet highway comfort',
          images: ['/images/hero-bg.jpg', '/images/categories/winter-tyres.jpg'],
          href: '/all-season-tyres',
        },
      ],
    },
    {
      id: 'truck-suv',
      brand: 'TOOR COMMERCIAL',
      title: 'Dynapro Truck & SUV',
      subtitle: 'Heavy-duty durability and load capacity for pickups and fleets.',
      bannerImage: '/images/categories/truck-suv-tyres.jpg',
      href: '/truck-suv-tyres',
      tyres: [
        {
          name: 'Dynapro AT2 Xtreme',
          badge: 'ALL-TERRAIN',
          tagline: 'Aggressive off-road bite with quiet highway manners',
          images: ['/images/categories/truck-suv-tyres.jpg', '/images/hero-bg.jpg'],
          href: '/truck-suv-tyres',
        },
        {
          name: 'Dynapro HT',
          badge: 'HIGHWAY',
          tagline: 'High-mileage highway tyre for light trucks & vans',
          images: ['/images/categories/truck-suv-tyres.jpg', '/images/categories/winter-tyres.jpg'],
          href: '/truck-suv-tyres',
        },
        {
          name: 'SmartFlex 11R22.5',
          badge: 'COMMERCIAL',
          tagline: 'Direct factory import for commercial fleets',
          images: ['/images/categories/truck-suv-tyres.jpg', '/images/hero-bg.jpg'],
          href: '/truck-suv-tyres',
        },
      ],
    },
  ],
  locations: [
    { city: 'Toronto', province: 'Ontario', href: '/city/toronto', note: 'Same-day dispatch & GTA fitment partners' },
    { city: 'Vancouver', province: 'British Columbia', href: '/city/vancouver', note: 'All-weather & coastal winter tyre specialists' },
    { city: 'Calgary', province: 'Alberta', href: '/city/calgary', note: 'Heavy-duty truck, SUV & severe snow stock' },
    { city: 'Edmonton', province: 'Alberta', href: '/city/edmonton', note: 'Sub-zero winter & commercial fleet hub' },
    { city: 'Winnipeg', province: 'Manitoba', href: '/city/winnipeg', note: 'Studdable winter & prairie highway tyres' },
    { city: 'Montreal', province: 'Quebec', href: '/city/montreal', note: 'Law-compliant 3PMSF winter tyre selection' },
  ],
  socialPosts: [
    { image: '/images/categories/winter-tyres.jpg', caption: 'Control on both wet and snowy Canadian roads.', platform: 'Instagram' },
    { image: '/images/hero-bg.jpg', caption: 'All-Weather performance built for every season.', platform: 'Instagram' },
    { image: '/images/categories/truck-suv-tyres.jpg', caption: 'Commercial & Fleet 11R22.5 ready for dispatch.', platform: 'LinkedIn' },
    { image: '/images/categories/winter-tyres.jpg', caption: '3PMSF Certified Winter Grip across Canada.', platform: 'Instagram' },
  ],
};

exports.getHomeConfig = async (req, res, next) => {
  try {
    let config = await HomeConfig.findOne({ key: 'default' }).lean();
    if (!config) {
      config = await HomeConfig.create(DEFAULT_HOME_CONFIG);
    }
    res.json({ success: true, data: config });
  } catch (err) {
    next(err);
  }
};

exports.updateHomeConfig = async (req, res, next) => {
  try {
    const config = await HomeConfig.findOneAndUpdate(
      { key: 'default' },
      { $set: req.body },
      { new: true, upsert: true, runValidators: true }
    );
    res.json({ success: true, data: config });
  } catch (err) {
    next(err);
  }
};

exports.uploadToCloudinary = async (req, res, next) => {
  try {
    const { image, folder = 'toor-tires' } = req.body;
    if (!image) {
      return res.status(400).json({ success: false, message: 'Image data is required' });
    }

    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;

    if (!cloudName || !apiKey || !apiSecret) {
      return res.status(400).json({
        success: false,
        message: 'Cloudinary credentials (CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET) are not configured in backend .env',
      });
    }

    const timestamp = Math.floor(Date.now() / 1000);
    const paramsToSign = `folder=${folder}&timestamp=${timestamp}${apiSecret}`;
    const signature = crypto.createHash('sha1').update(paramsToSign).digest('hex');

    const formData = new FormData();
    formData.append('file', image);
    formData.append('api_key', apiKey);
    formData.append('timestamp', String(timestamp));
    formData.append('folder', folder);
    formData.append('signature', signature);

    const resourceType = String(image).startsWith('data:video/') ? 'video' : 'image';
    const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`, {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();
    if (!response.ok) {
      return res.status(400).json({
        success: false,
        message: data.error?.message || 'Cloudinary upload failed',
      });
    }

    res.json({ success: true, url: data.secure_url, publicId: data.public_id });
  } catch (err) {
    next(err);
  }
};
