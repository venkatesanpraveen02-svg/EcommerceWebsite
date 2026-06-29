const WishlistModel = require('../models/wishlistModel');

const WishlistController = {
  async getWishlist(req, res) {
    try {
      const wishlist = await WishlistModel.getByUserId(req.user.id);
      return res.status(200).json({ success: true, wishlist });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ success: false, message: 'Server error retrieving wishlist' });
    }
  },

  async addToWishlist(req, res) {
    try {
      const { productId } = req.body;
      const userId = req.user.id;

      if (!productId) {
        return res.status(400).json({ success: false, message: 'Product ID is required' });
      }

      await WishlistModel.add({ userId, productId });
      return res.status(200).json({ success: true, message: 'Product added to wishlist' });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ success: false, message: 'Server error adding to wishlist' });
    }
  },

  async removeFromWishlist(req, res) {
    try {
      const productId = req.params.id;
      const userId = req.user.id;

      if (!productId) {
        return res.status(400).json({ success: false, message: 'Product ID is required' });
      }

      await WishlistModel.remove({ userId, productId: parseInt(productId, 10) });
      return res.status(200).json({ success: true, message: 'Product removed from wishlist' });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ success: false, message: 'Server error removing from wishlist' });
    }
  }
};

module.exports = WishlistController;
