const OrderModel = require('../models/orderModel');

const OrderController = {
  async placeOrder(req, res) {
    try {
      const userId = req.user.id;
      const { totalAmount, paymentMethod, items, address } = req.body;

      if (!totalAmount || !paymentMethod || !items || !items.length || !address) {
        return res.status(400).json({ success: false, message: 'Missing required order details' });
      }

      // Generate a unique order number (FH + 6 random digits)
      const randomDigits = Math.floor(100000 + Math.random() * 900000);
      const orderNumber = 'FH' + randomDigits;

      const orderId = await OrderModel.placeOrderTransaction({
        userId,
        orderNumber,
        totalAmount,
        paymentMethod,
        items,
        address
      });

      return res.status(200).json({
        success: true,
        message: 'Order placed successfully',
        orderId,
        orderNumber
      });
    } catch (error) {
      console.error(error);
      if (error.message && error.message.startsWith('Insufficient stock')) {
        return res.status(400).json({ success: false, message: 'This item is no longer available in the requested quantity.' });
      }
      return res.status(500).json({ success: false, message: 'Server error placing order' });
    }
  },

  async cancelOrder(req, res) {
    try {
      const userId = req.user.id;
      const orderId = parseInt(req.params.id, 10);

      if (!orderId) {
        return res.status(400).json({ success: false, message: 'Order ID is required' });
      }

      await OrderModel.cancelOrderTransaction({ userId, orderId });

      return res.status(200).json({ success: true, message: 'Order cancelled successfully' });
    } catch (error) {
      console.error(error);
      const isClientError = error.message === 'Order not found' || error.message === 'Order is already cancelled';
      return res.status(isClientError ? 400 : 500).json({ 
        success: false, 
        message: isClientError ? error.message : 'Server error cancelling order' 
      });
    }
  },

  async getOrders(req, res) {
    try {
      const orders = await OrderModel.getByUserId(req.user.id);
      return res.status(200).json({ success: true, orders });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ success: false, message: 'Server error retrieving orders' });
    }
  }
};

module.exports = OrderController;
