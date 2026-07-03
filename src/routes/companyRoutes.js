const express = require('express');
const router = express.Router();
const {
  createCompanyProfile,
  getCompanyProfile,
  updateCompanyProfile,
  deleteCompanyProfile,
} = require('../controllers/companyController');
const { protect } = require('../middleware/authMiddleware');

router.post('/profile', protect, createCompanyProfile);
router.get('/profile', protect, getCompanyProfile);
router.put('/profile', protect, updateCompanyProfile);
router.delete('/profile', protect, deleteCompanyProfile);

module.exports = router;