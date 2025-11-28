const express = require('express');
const { getUserFeed } = require('../controllers/feedController');
const { authenticateToken } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/feed', authenticateToken, getUserFeed);

module.exports = router;
