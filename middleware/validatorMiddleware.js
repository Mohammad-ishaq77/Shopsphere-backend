const { body, validationResult } = require('express-validator');

// Function to catch errors from the rules below
const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array().map(err => err.msg) });
    }
    next();
};

// Registration Rules
const registerRules = [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
];

// Product Rules
const productRules = [
    body('name').notEmpty().withMessage('Product name is required'),
    body('price').isFloat({ gt: 0 }).withMessage('Price must be a number greater than 0'),
    body('stock').isInt({ min: 0 }).withMessage('Stock cannot be negative'),
    body('category').notEmpty().withMessage('Category is required'),
];

module.exports = { validate, registerRules, productRules };