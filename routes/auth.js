const express = require('express');
const router = express.Router();
const { register, login, me } = require('../controllers/authController');
const { validateRegister, validateLogin } = require('../middleware/validation');
const { authenticateToken } = require('../middleware/auth');

// POST /api/auth/register
router.post('/register', validateRegister, register);

// POST /api/auth/login
router.post('/login', validateLogin, login);

// GET /api/auth/me - Get current user profile
router.get('/me', authenticateToken, me);

module.exports = router;
