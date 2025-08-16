const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, changePassword } = require('../controllers/usersController');
const { authenticateToken } = require('../middleware/auth');

// All routes require authentication
router.use(authenticateToken);

// GET /api/users/profile
router.get('/profile', getProfile);

// PUT /api/users/profile
router.put('/profile', updateProfile);

// PUT /api/users/change-password
router.put('/change-password', changePassword);

module.exports = router;
