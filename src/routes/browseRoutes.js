const express = require('express');
const router = express.Router();
const { browseCandidates } = require('../controllers/browseController');

router.get('/candidates', browseCandidates);

module.exports = router;