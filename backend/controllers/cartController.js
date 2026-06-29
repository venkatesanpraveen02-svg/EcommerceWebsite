const CartModel = require('../models/cartModel');
const ProductModel = require('../models/productModel');

const CartController = {
  async getCart(req, res) {
    try {
      const cart = await CartModel.getByUserId(req.user.id);
      return res.status(200).json({ success: true, cart });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ success: false, message: 'Server error retrieving cart' });
    }
  },

  async addToCart(req, res) {
    try {
      const { productId, quantity, selectedSize } = req.body;
      const userId = req.user.id;

      if (!productId) {
        return res.status(400).json({ success: false, message: 'Product ID is required' });
      }

      const qtyToAdd = parseInt(quantity || 1, 10);

      // Check product stock
      const product = await ProductModel.getById(productId);
      if (!product) {
        return res.status(404).json({ success: false, message: 'Product not found' });
      }

      const stock = parseInt(product.stock || 0, 10);
      
      // Get current quantity in cart for this product & size
      const cart = await CartModel.getByUserId(userId);
      const existingItem = cart.find(item => item.id === parseInt(productId, 10) && item.selectedSize === selectedSize);
      const currentQty = existingItem ? existingItem.quantity : 0;

      if (currentQty + qtyToAdd > stock) {
        return res.status(400).json({ success: false, message: `Only ${stock} units available` });
      }

      await CartModel.addOrIncrement({
        userId,
        productId,
        quantity: qtyToAdd,
        selectedSize: selectedSize || null
      });

      return res.status(200).json({ success: true, message: 'Product added to cart' });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ success: false, message: 'Server error adding to cart' });
    }
  },

  async updateQuantity(req, res) {
    try {
      const { productId, quantity, selectedSize } = req.body;
      const userId = req.user.id;

      if (!productId || quantity === undefined) {
        return res.status(400).json({ success: false, message: 'Product ID and quantity are required' });
      }

      const targetQty = parseInt(quantity, 10);

      // Check product stock
      const product = await ProductModel.getById(productId);
      if (!product) {
        return res.status(404).json({ success: false, message: 'Product not found' });
      }

      const stock = parseInt(product.stock || 0, 10);

      if (targetQty > stock) {
        return res.status(400).json({ success: false, message: `Only ${stock} units available` });
      }

      await CartModel.updateQuantity({
        userId,
        productId,
        quantity: targetQty,
        selectedSize: selectedSize || null
      });

      return res.status(200).json({ success: true, message: 'Cart quantity updated' });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ success: false, message: 'Server error updating cart quantity' });
    }
  },

  async removeFromCart(req, res) {
    try {
      const productId = req.params.id;
      const { selectedSize } = req.query; // Size might be query param
      const userId = req.user.id;

      if (!productId) {
        return res.status(400).json({ success: false, message: 'Product ID is required' });
      }

      await CartModel.remove({
        userId,
        productId: parseInt(productId, 10),
        selectedSize: selectedSize || null
      });

      return res.status(200).json({ success: true, message: 'Product removed from cart' });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ success: false, message: 'Server error removing from cart' });
    }
  },

  async clearCart(req, res) {
    try {
      const userId = req.user.id;
      await CartModel.clear(userId);
      return res.status(200).json({ success: true, message: 'Cart cleared successfully' });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ success: false, message: 'Server error clearing cart' });
    }
  }
};

module.exports = CartController;
