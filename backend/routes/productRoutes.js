const express = require('express');
const router = express.Router();
const ProductController = require('../controllers/productController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/', ProductController.getProducts);
router.get('/:id', ProductController.getProductById);

// Reviews system routes
router.get('/:id/reviews', ProductController.getProductReviews);
router.post('/:id/reviews', authMiddleware, ProductController.addProductReview);

module.exports = router;
