const db = require('../config/db');

const OrderModel = {
  // Method to save a checkout order with all items and shipping address inside a transaction
  // Method to save a checkout order with all items and shipping address inside a transaction
  async placeOrderTransaction({ userId, orderNumber, totalAmount, paymentMethod, items, address }) {
    const connection = await db.getConnection();
    try {
      await connection.beginTransaction();

      // 1. Insert order
      const [orderResult] = await connection.query(
        `INSERT INTO orders (order_number, user_id, total_amount, payment_method, order_status) 
         VALUES (?, ?, ?, ?, 'confirmed')`,
        [orderNumber, userId, totalAmount, paymentMethod]
      );
      const orderId = orderResult.insertId;

      // 2. Insert order items and deduct stock
      for (const item of items) {
        const [updateResult] = await connection.query(
          `UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?`,
          [item.quantity, item.id, item.quantity]
        );
        if (updateResult.affectedRows === 0) {
          throw new Error(`Insufficient stock for product: ${item.name || item.id}`);
        }

        await connection.query(
          `INSERT INTO order_items (order_id, product_id, quantity, price, selected_size) 
           VALUES (?, ?, ?, ?, ?)`,
          [orderId, item.id, item.quantity, item.price, item.selectedSize]
        );
      }

      // 3. Insert address
      await connection.query(
        `INSERT INTO addresses (user_id, name, phone, address_line1, city, state, pincode) 
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          userId,
          address.name,
          address.phone,
          address.addressLine1,
          address.city,
          address.state,
          address.pincode
        ]
      );

      // 4. Clear user's cart
      await connection.query('DELETE FROM cart WHERE user_id = ?', [userId]);

      await connection.commit();
      return orderId;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  },

  async cancelOrderTransaction({ userId, orderId }) {
    const connection = await db.getConnection();
    try {
      await connection.beginTransaction();

      // 1. Get order details to verify ownership and current status
      const [orders] = await connection.query(
        'SELECT * FROM orders WHERE id = ? AND user_id = ? FOR UPDATE',
        [orderId, userId]
      );

      if (orders.length === 0) {
        throw new Error('Order not found');
      }

      const order = orders[0];
      if (order.order_status === 'Cancelled') {
        throw new Error('Order is already cancelled');
      }

      // 2. Get order items
      const [items] = await connection.query(
        'SELECT product_id, quantity FROM order_items WHERE order_id = ?',
        [orderId]
      );

      // 3. Restore stock for each item
      for (const item of items) {
        await connection.query(
          'UPDATE products SET stock = stock + ? WHERE id = ?',
          [item.quantity, item.product_id]
        );
      }

      // 4. Update order status
      await connection.query(
        "UPDATE orders SET order_status = 'Cancelled' WHERE id = ?",
        [orderId]
      );

      await connection.commit();
      return true;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  },

  async getByUserId(userId) {
    // Load orders
    const [orders] = await db.query(
      'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );

    // Populate order items for each order
    const populatedOrders = [];
    for (const order of orders) {
      const [items] = await db.query(
        `SELECT oi.quantity, oi.price, oi.selected_size as selectedSize, p.name, p.image_url as image, p.brand, p.category 
         FROM order_items oi
         JOIN products p ON oi.product_id = p.id
         WHERE oi.order_id = ?`,
        [order.id]
      );
      
      populatedOrders.push({
        id: order.id,
        orderId: order.order_number, // Maintain compatibility with frontend
        orderNumber: order.order_number,
        total: parseFloat(order.total_amount),
        paymentMethod: order.payment_method,
        status: order.order_status,
        date: new Date(order.created_at).toLocaleDateString(),
        items: items.map(item => ({
          ...item,
          price: parseFloat(item.price),
          quantity: parseInt(item.quantity, 10)
        }))
      });
    }

    return populatedOrders;
  }
};

module.exports = OrderModel;
