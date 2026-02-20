const express = require('express');
const router = express.Router();
const { getProfile, updateProfile } = require('../controllers/profileController');

// GET /api/profile - Get profile
router.get('/', getProfile);

// PUT /api/profile - Update profile
router.put('/', updateProfile);

module.exports = router;
