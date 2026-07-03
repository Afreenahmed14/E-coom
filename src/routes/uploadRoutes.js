const express = require('express');
const router = express.Router();
const { uploadProfileImage, uploadResume } = require('../controllers/uploadController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.post('/profile-image', protect, upload.any(), uploadProfileImage);
router.post('/resume', protect, upload.any(), uploadResume);

module.exports = router;