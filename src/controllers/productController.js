const Product = require('../models/Product');
const Brand = require('../models/Brand');

async function getProducts(req, res, next) {
  try {
    const {
      page = 1,
      limit = 12,
      sort = 'featured',
      season,
      brand,
      category,
      subcategory,
      vehicleType,
      application,
      position,
      search,
      featured,
      width,
      aspectRatio,
      rimDiameter,
      year,
      make,
      model,
    } = req.query;

    const filter = {};

    if (season) filter.season = season;
    if (category) filter.category = category;
    if (subcategory) filter.subcategory = subcategory;
    if (vehicleType) filter.vehicleType = vehicleType;
    if (application) filter.applications = application;
    if (position) filter.positions = position;
    if (featured === 'true') filter.isFeatured = true;

    if (brand) {
      const brandDoc = await Brand.findOne({ slug: brand.toLowerCase() });
      if (brandDoc) {
        filter.brand = brandDoc._id;
      } else {
        return res.json({
          success: true,
          data: [],
          pagination: { total: 0, page: Number(page), limit: Number(limit), totalPages: 0 },
        });
      }
    }

    if (width) filter['size.width'] = Number(width);
    if (aspectRatio) filter['size.aspectRatio'] = Number(aspectRatio);
    if (rimDiameter) filter['size.rimDiameter'] = Number(rimDiameter);

    if (year || make || model) {
      const vehicleMatch = {};
      if (year) vehicleMatch.year = Number(year);
      if (make) vehicleMatch.make = new RegExp(make, 'i');
      if (model) vehicleMatch.model = new RegExp(model, 'i');
      filter.compatibleVehicles = { $elemMatch: vehicleMatch };
    }

    if (search) {
      filter.$or = [
        { name: new RegExp(search, 'i') },
        { 'size.formatted': new RegExp(search, 'i') },
        { sku: new RegExp(search, 'i') },
      ];
    }

    let sortObj = { isFeatured: -1, createdAt: -1 };
    if (sort === 'price-asc') sortObj = { priceCAD: 1 };
    if (sort === 'price-desc') sortObj = { priceCAD: -1 };
    if (sort === 'rating') sortObj = { rating: -1 };

    const pageNum = Math.max(1, Number(page));
    const limitNum = Math.min(50, Math.max(1, Number(limit)));
    const skip = (pageNum - 1) * limitNum;

    const [products, total] = await Promise.all([
      Product.find(filter)
        .populate('brand', 'name slug')
        .populate('category', 'name slug')
        .populate('subcategory', 'name slug')
        .sort(sortObj)
        .skip(skip)
        .limit(limitNum),
      Product.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: products,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum),
      },
    });
  } catch (error) {
    next(error);
  }
}

async function getProductBySlug(req, res, next) {
  try {
    const product = await Product.findOne({ slug: req.params.slug })
      .populate('brand', 'name slug')
      .populate('category', 'name slug')
      .populate('subcategory', 'name slug');

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
}

async function createProduct(req, res, next) {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
}

async function updateProduct(req, res, next) {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
}

async function deleteProduct(req, res, next) {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, message: 'Product deleted' });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getProducts,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct,
};
