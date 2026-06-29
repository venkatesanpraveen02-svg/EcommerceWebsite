const db = require('../config/db');

const WishlistModel = {
  async getByUserId(userId) {
    const query = `
      SELECT p.* FROM wishlist w
      JOIN products p ON w.product_id = p.id
      WHERE w.user_id = ?
    `;
    const [rows] = await db.query(query, [userId]);
    // Map database snake_case fields back to matching frontend camelCase keys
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
      stock: row.stock
    }));
  },

  async add({ userId, productId }) {
    const [result] = await db.query(
      'INSERT IGNORE INTO wishlist (user_id, product_id) VALUES (?, ?)',
      [userId, productId]
    );
    return result.affectedRows > 0;
  },

  async remove({ userId, productId }) {
    const [result] = await db.query(
      'DELETE FROM wishlist WHERE user_id = ? AND product_id = ?',
      [userId, productId]
    );
    return result.affectedRows > 0;
  }
};

module.exports = WishlistModel;
