const express = require('express');
const router = express.Router();
const {
  createProfile,
  getMyProfile,
  updateProfile,
  deleteProfile,
} = require('../controllers/candidateController');
const { protect } = require('../middleware/authMiddleware');

// All routes are protected — JWT token required
router.post('/profile', protect, createProfile);
router.get('/profile', protect, getMyProfile);
router.put('/profile', protect, updateProfile);
router.delete('/profile', protect, deleteProfile);

module.exports = router;