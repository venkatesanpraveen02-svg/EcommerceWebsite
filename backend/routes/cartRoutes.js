const express = require('express');
const router = express.Router();
const CartController = require('../controllers/cartController');
const authMiddleware = require('../middleware/authMiddleware');

// All cart endpoints are JWT protected
router.use(authMiddleware);

router.get('/', CartController.getCart);
router.post('/', CartController.addToCart);
router.put('/', CartController.updateQuantity);
router.delete('/:id', CartController.removeFromCart);
router.delete('/', CartController.clearCart);

module.exports = router;
