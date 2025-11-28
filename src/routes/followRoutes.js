const express = require('express');
const { startFollowing, stopFollowing } = require('../controllers/followController');
const { authenticateToken } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/follow', authenticateToken, startFollowing);
router.post('/unfollow', authenticateToken, stopFollowing);

module.exports = router;
