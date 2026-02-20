const express = require('express');
const router = express.Router();
const { 
  register, 
  login, 
  getCurrentAdmin, 
  updateProfile, 
  changePassword 
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// Public routes
router.post('/register', register); // Keep this protected in production
router.post('/login', login);


// Protected routes
router.get('/me', protect, getCurrentAdmin);
router.put('/profile', protect, updateProfile);
router.put('/change-password', protect, changePassword);

module.exports = router;