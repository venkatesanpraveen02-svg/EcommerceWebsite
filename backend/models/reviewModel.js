const db = require('../config/db');

const ReviewModel = {
  async createTable() {
    await db.query(`
      CREATE TABLE IF NOT EXISTS product_reviews (
        id INT AUTO_INCREMENT PRIMARY KEY,
        product_id INT NOT NULL,
        user_id INT NOT NULL,
        rating INT NOT NULL,
        review_text TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `);
    console.log('Database Table product_reviews verified/created successfully.');
  },

  async getByProductId(productId) {
    const [rows] = await db.query(`
      SELECT r.*, u.name AS user_name 
      FROM product_reviews r 
      JOIN users u ON r.user_id = u.id 
      WHERE r.product_id = ? 
      ORDER BY r.created_at DESC
    `, [productId]);
    return rows;
  },

  async create(review) {
    const [result] = await db.query(`
      INSERT INTO product_reviews (product_id, user_id, rating, review_text) 
      VALUES (?, ?, ?, ?)
    `, [review.productId, review.userId, review.rating, review.reviewText]);
    return result.insertId;
  },

  async getStatsByProductId(productId) {
    const [rows] = await db.query(`
      SELECT COUNT(*) AS count, COALESCE(AVG(rating), 0) AS average 
      FROM product_reviews 
      WHERE product_id = ?
    `, [productId]);
    return rows[0];
  },

  async updateProductRating(productId, avgRating, count) {
    await db.query(`
      UPDATE products 
      SET rating = ?, reviews = ? 
      WHERE id = ?
    `, [avgRating, count, productId]);
  }
};

module.exports = ReviewModel;
