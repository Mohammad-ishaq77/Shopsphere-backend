const express = require('express');
const router = express.Router();
const { 
    addOrderItems, 
    getMyOrders,     // Make sure this name matches exactly
    getAllOrders,    // Make sure this name matches exactly
    updateOrderStatus 
} = require('../controllers/orderController');

const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

// User Routes
router.post('/', protect, addOrderItems);
router.get('/myorders', protect, getMyOrders);

// Admin Routes
router.get('/', protect, admin, getAllOrders);
router.put('/:id/status', protect, admin, updateOrderStatus);

module.exports = router;