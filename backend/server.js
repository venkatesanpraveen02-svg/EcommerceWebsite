const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const wishlistRoutes = require('./routes/wishlistRoutes');
const orderRoutes = require('./routes/orderRoutes');
const userRoutes = require('./routes/userRoutes');
const ProductModel = require('./models/productModel');
const ReviewModel = require('./models/reviewModel');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS and body parsing
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend static assets (HTML, CSS, JS, Images)
app.use(express.static(path.join(__dirname, '../frontend')));

// Serve root images directory under /images route
app.use('/images', express.static(path.join(__dirname, '../images')));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/wishlist', wishlistRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/user', userRoutes);

// Fallback to frontend index.html for single page client navigation
app.get('*', (req, res, next) => {
  // If requesting API paths, pass it to 404 handler
  if (req.path.startsWith('/api/')) {
    return next();
  }
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Database seeding & server startup
async function startServer() {
  try {
    console.log('Verifying database tables...');
    await ReviewModel.createTable();
    console.log('Verifying products database seeding...');
    await ProductModel.seedDefaultProducts();
    
    console.log('Verifying demo user seeding...');
    const UserModel = require('./models/userModel');
    const bcrypt = require('bcryptjs');
    const demoEmail = 'demo@fashionhub.com';
    const existingDemo = await UserModel.findByEmail(demoEmail);
    if (!existingDemo) {
      const passwordHash = await bcrypt.hash('123456', 10);
      await UserModel.create({
        name: 'Demo Account',
        email: demoEmail,
        passwordHash: passwordHash
      });
      console.log('Demo user seeded successfully!');
    }
    
    app.listen(PORT, () => {
      console.log(`FashionHub Server running successfully on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server due to connection or seeding error:', error);
    // Even if database connection fails, start server so static files can be served
    app.listen(PORT, () => {
      console.log(`FashionHub Server running in fallback mode on http://localhost:${PORT}`);
    });
  }
}

startServer();
