const db = require('../config/db');

const UserController = {
  async getProfile(req, res) {
    try {
      const userId = req.user.id;

      // Fetch user info
      const [userRows] = await db.query('SELECT id, name, email, created_at FROM users WHERE id = ?', [userId]);
      if (userRows.length === 0) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }

      const user = userRows[0];

      // Fetch orders count
      const [orderRows] = await db.query('SELECT COUNT(*) AS count FROM orders WHERE user_id = ?', [userId]);

      // Fetch wishlist count
      const [wishlistRows] = await db.query('SELECT COUNT(*) AS count FROM wishlist WHERE user_id = ?', [userId]);

      // Fetch cart count (sum of quantity)
      const [cartRows] = await db.query('SELECT COALESCE(SUM(quantity), 0) AS count FROM cart WHERE user_id = ?', [userId]);

      // Format created_at date to YYYY-MM-DD
      const date = new Date(user.created_at);
      const yyyy = date.getFullYear();
      const mm = String(date.getMonth() + 1).padStart(2, '0');
      const dd = String(date.getDate()).padStart(2, '0');
      const memberSince = `${yyyy}-${mm}-${dd}`;

      return res.status(200).json({
        success: true,
        id: user.id,
        name: user.name,
        email: user.email,
        orders: orderRows[0].count,
        wishlist: wishlistRows[0].count,
        cart: parseInt(cartRows[0].count, 10),
        memberSince: memberSince
      });

    } catch (error) {
      console.error('Error fetching user profile:', error);
      return res.status(500).json({ success: false, message: 'Server error retrieving profile' });
    }
  }
};

module.exports = UserController;
