const express = require('express');
const router = express.Router();
const OrderController = require('../controllers/orderController');
const authMiddleware = require('../middleware/authMiddleware');

// All order endpoints are JWT protected
router.use(authMiddleware);

router.post('/', OrderController.placeOrder);
router.put('/:id/cancel', OrderController.cancelOrder);
router.get('/', OrderController.getOrders);

module.exports = router;
