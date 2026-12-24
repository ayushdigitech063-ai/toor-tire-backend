const mongoose = require('mongoose');
const env = require('../config/env');
const Blog = require('../models/Blog');

async function seedBlog() {
  try {
    await mongoose.connect(env.mongodbUri);
    await Blog.findOneAndUpdate(
      { slug: 'when-to-switch-to-winter-tyres-in-canada' },
      {
        title: 'When Should You Switch to Winter Tyres in Canada?',
        slug: 'when-to-switch-to-winter-tyres-in-canada',
        category: 'Winter Driving',
        excerpt:
          'Learn the 7°C rule, provincial winter tyre laws, and how 3PMSF winter tyres keep you safe on Canadian snow and ice.',
        image: '/images/categories/winter-tyres.jpg',
        author: 'TOOR TIRE Canada',
        content:
          '<h2>Why the 7°C Rule Matters in Canada</h2><p>Once daily temperatures consistently drop below <strong>7°C</strong>, all-season rubber compounds harden and lose grip. Dedicated <strong>3PMSF-rated winter tyres</strong> stay flexible in sub-zero weather, giving you shorter braking distances on snow, slush, and black ice.</p><h2>Provincial Winter Tyre Regulations</h2><p>In Quebec, winter tyres are mandatory from December 1 to March 15. In British Columbia, winter tyres or chains are required on designated mountain highways starting October 1. Even in Ontario, Alberta, and Manitoba, insurance providers often offer winter tyre discounts.</p>',
        faqs: [
          {
            question: 'What temperature should I install winter tyres?',
            answer: 'Install winter tyres when daytime temperatures consistently stay at or below 7°C.',
          },
          {
            question: 'Are all-weather tyres legal in Quebec?',
            answer: 'Yes, all-weather tyres carrying the 3PMSF Three-Peak Mountain Snowflake symbol meet Quebec winter tyre requirements.',
          },
        ],
        seo: {
          metaTitle: 'When to Switch to Winter Tyres in Canada | TOOR TIRE Guide',
          metaDescription:
            'Discover the 7°C rule, Canadian provincial winter tyre laws, and how to choose the best winter tyres for snow and ice.',
        },
        isPublished: true,
      },
      { upsert: true, new: true }
    );
    console.log('Seeded 1 Canadian tyre blog post.');
  } catch (err) {
    console.error('Failed to seed blog:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedBlog();
