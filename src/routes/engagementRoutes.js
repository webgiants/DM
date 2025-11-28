const express = require('express');
const { addLikeToPost, removeLikeFromPost } = require('../controllers/likeController');
const { addCommentToPost } = require('../controllers/commentController');
const { authenticateToken } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/:id/like', authenticateToken, addLikeToPost);
router.delete('/:id/like', authenticateToken, removeLikeFromPost);
router.post('/:id/comment', authenticateToken, addCommentToPost);

module.exports = router;
