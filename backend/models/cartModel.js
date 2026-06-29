const db = require('../config/db');

const CartModel = {
  async getByUserId(userId) {
    const query = `
      SELECT c.quantity, c.selected_size, p.* FROM cart c
      JOIN products p ON c.product_id = p.id
      WHERE c.user_id = ?
    `;
    const [rows] = await db.query(query, [userId]);
    return rows.map(row => ({
      id: row.id,
      name: row.name,
      category: row.category,
      subcategory: row.subcategory,
      brand: row.brand,
      price: parseFloat(row.price),
      originalPrice: parseFloat(row.original_price),
      rating: parseFloat(row.rating),
      reviews: row.reviews,
      description: row.description,
      image: row.image_url,
      sizes: row.sizes ? row.sizes.split(',') : [],
      colors: row.colors ? row.colors.split(',') : [],
      stock: row.stock,
      quantity: parseInt(row.quantity, 10),
      selectedSize: row.selected_size
    }));
  },

  async addOrIncrement({ userId, productId, quantity, selectedSize }) {
    const query = `
      INSERT INTO cart (user_id, product_id, quantity, selected_size) 
      VALUES (?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE quantity = quantity + VALUES(quantity)
    `;
    const [result] = await db.query(query, [userId, productId, quantity, selectedSize || '']);
    return result;
  },

  async updateQuantity({ userId, productId, quantity, selectedSize }) {
    const query = `
      UPDATE cart SET quantity = ? 
      WHERE user_id = ? AND product_id = ? AND selected_size = ?
    `;
    const [result] = await db.query(query, [quantity, userId, productId, selectedSize || '']);
    return result;
  },

  async remove({ userId, productId, selectedSize }) {
    const query = 'DELETE FROM cart WHERE user_id = ? AND product_id = ? AND selected_size = ?';
    const [result] = await db.query(query, [userId, productId, selectedSize || '']);
    return result;
  },

  async clear(userId) {
    const [result] = await db.query('DELETE FROM cart WHERE user_id = ?', [userId]);
    return result;
  }
};

module.exports = CartModel;
