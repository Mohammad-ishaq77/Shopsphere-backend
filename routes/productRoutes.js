const express = require('express');
const router = express.Router();
const { 
    getProducts, 
    getProductById, 
    createProduct, 
    updateProduct, 
    deleteProduct 
} = require('../controllers/productController');

const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');
const { productRules, validate } = require('../middleware/validatorMiddleware');

// PUBLIC ROUTES
// @desc    Fetch all products
router.get('/', getProducts);

// @desc    Fetch single product
router.get('/:id', getProductById);

// ADMIN ONLY ROUTES
// @desc    Create a product
router.post('/', protect, admin, productRules, validate, createProduct);

// @desc    Update a product
router.put('/:id', protect, admin, productRules, validate, updateProduct);

// @desc    Delete a product
router.delete('/:id', protect, admin, deleteProduct);

module.exports = router;