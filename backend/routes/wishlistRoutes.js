const express = require('express');
const router = express.Router();
const WishlistController = require('../controllers/wishlistController');
const authMiddleware = require('../middleware/authMiddleware');

// All wishlist endpoints are JWT protected
router.use(authMiddleware);

router.get('/', WishlistController.getWishlist);
router.post('/', WishlistController.addToWishlist);
router.delete('/:id', WishlistController.removeFromWishlist);

module.exports = router;
