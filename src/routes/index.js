const express = require('express');
const rateLimit = require('express-rate-limit');
const productController = require('../controllers/productController');
const leadController = require('../controllers/leadController');
const catalogController = require('../controllers/catalogController');
const authController = require('../controllers/authController');
const Blog = require('../models/Blog');
const homeConfigController = require('../controllers/homeConfigController');
const { requireAuth, requireAdmin } = require('../middlewares/auth');

const router = express.Router();

const leadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { success: false, message: 'Too many requests, please try again later.' },
});

// Health
router.get('/health', (req, res) => {
  res.json({ success: true, status: 'ok', timestamp: new Date().toISOString() });
});

// Products
router.get('/products', productController.getProducts);
router.get('/products/:slug', productController.getProductBySlug);
router.post('/products', requireAuth, requireAdmin, productController.createProduct);
router.put('/products/:id', requireAuth, requireAdmin, productController.updateProduct);
router.delete('/products/:id', requireAuth, requireAdmin, productController.deleteProduct);

// Categories & Brands
router.get('/categories', catalogController.getCategories);
router.post('/categories', requireAuth, requireAdmin, catalogController.createCategory);
router.delete('/categories/:id', requireAuth, requireAdmin, catalogController.deleteCategory);
router.get('/brands', catalogController.getBrands);
router.post('/brands', requireAuth, requireAdmin, catalogController.createBrand);
router.put('/brands/:id', requireAuth, requireAdmin, catalogController.updateBrand);
router.delete('/brands/:id', requireAuth, requireAdmin, catalogController.deleteBrand);

// Services & Reviews
router.get('/services', catalogController.getServices);
router.get('/reviews', catalogController.getReviews);

// Leads & Contact
router.post('/leads', leadLimiter, leadController.createLead);
router.post('/contact', leadLimiter, leadController.createLead);
router.post('/service-bookings', leadLimiter, leadController.createLead);
router.get('/leads', requireAuth, requireAdmin, leadController.getLeads);
router.get('/leads/:id', requireAuth, requireAdmin, leadController.getLeadById);
router.patch('/leads/:id', requireAuth, requireAdmin, leadController.updateLeadStatus);
router.delete('/leads/:id', requireAuth, requireAdmin, leadController.deleteLead);

// Newsletter
router.post('/newsletter/subscribe', leadLimiter, catalogController.subscribeNewsletter);

// Auth
router.post('/auth/login', authController.login);
router.post('/auth/logout', authController.logout);
router.get('/auth/me', requireAuth, authController.me);

// Blogs
router.get('/blogs', async (req, res, next) => {
  try {
    const blogs = await Blog.find({ isPublished: true }).sort({ createdAt: -1 });
    res.json({ success: true, data: blogs });
  } catch (err) {
    next(err);
  }
});

router.get('/blogs/:slug', async (req, res, next) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug });
    if (!blog) return res.status(404).json({ success: false, message: 'Blog not found' });
    res.json({ success: true, data: blog });
  } catch (err) {
    next(err);
  }
});

router.post('/blogs', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const blog = await Blog.create(req.body);
    res.status(201).json({ success: true, data: blog });
  } catch (err) {
    next(err);
  }
});

router.put('/blogs/:id', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!blog) return res.status(404).json({ success: false, message: 'Blog not found' });
    res.json({ success: true, data: blog });
  } catch (err) {
    next(err);
  }
});

router.delete('/blogs/:id', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Blog deleted' });
  } catch (err) {
    next(err);
  }
});

// Home Page CMS & Cloudinary Upload
router.get('/home-config', homeConfigController.getHomeConfig);
router.put('/home-config', requireAuth, requireAdmin, homeConfigController.updateHomeConfig);
router.post('/upload', requireAuth, requireAdmin, homeConfigController.uploadToCloudinary);

module.exports = router;
