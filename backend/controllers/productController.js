const ProductModel = require('../models/productModel');
const ReviewModel = require('../models/reviewModel');

const ProductController = {
  async getProducts(req, res) {
    try {
      const products = await ProductModel.getAll();
      
      // Map DB columns back to frontend camelCase keys
      const formattedProducts = products.map(row => ({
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

      return res.status(200).json({ success: true, products: formattedProducts });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ success: false, message: 'Server error retrieving products' });
    }
  },

  async getProductById(req, res) {
    try {
      const id = req.params.id;
      const product = await ProductModel.getById(id);

      if (!product) {
        return res.status(404).json({ success: false, message: 'Product not found' });
      }

      const formattedProduct = {
        id: product.id,
        name: product.name,
        category: product.category,
        subcategory: product.subcategory,
        brand: product.brand,
        price: parseFloat(product.price),
        originalPrice: parseFloat(product.original_price),
        rating: parseFloat(product.rating),
        reviews: product.reviews,
        description: product.description,
        image: product.image_url,
        sizes: product.sizes ? product.sizes.split(',') : [],
        colors: product.colors ? product.colors.split(',') : [],
        stock: product.stock
      };

      return res.status(200).json({ success: true, product: formattedProduct });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ success: false, message: 'Server error retrieving product details' });
    }
  },

  async getProductReviews(req, res) {
    try {
      const productId = req.params.id;
      const reviews = await ReviewModel.getByProductId(productId);
      return res.status(200).json({ success: true, reviews });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ success: false, message: 'Server error retrieving reviews' });
    }
  },

  async addProductReview(req, res) {
    try {
      const productId = req.params.id;
      const userId = req.user.id;
      const { rating, reviewText } = req.body;

      if (!rating || rating < 1 || rating > 5) {
        return res.status(400).json({ success: false, message: 'Rating must be between 1 and 5' });
      }

      await ReviewModel.create({
        productId,
        userId,
        rating,
        reviewText
      });

      const stats = await ReviewModel.getStatsByProductId(productId);
      const avgRating = parseFloat(parseFloat(stats.average).toFixed(2));
      const count = stats.count;

      await ReviewModel.updateProductRating(productId, avgRating, count);

      return res.status(200).json({
        success: true,
        message: 'Review submitted successfully',
        rating: avgRating,
        reviews: count
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ success: false, message: 'Server error submitting review' });
    }
  }
};

module.exports = ProductController;
