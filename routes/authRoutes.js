const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/authController');
const { registerRules, validate } = require('../middleware/validatorMiddleware');

// @desc    Register a new user
// @route   POST /api/auth/register
router.post('/register', registerRules, validate, registerUser);

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
router.post('/login', loginUser);

module.exports = router;