const express = require('express');
const router = express.Router();
const destinationController = require('../controllers/destinationController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/suggestions', authMiddleware, destinationController.getSuggestions);

module.exports = router;