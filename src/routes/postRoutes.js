const express = require('express');
const { createNewPost, deletePost } = require('../controllers/postController');
const { authenticateToken } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', authenticateToken, createNewPost);
router.delete('/:id', authenticateToken, deletePost);

module.exports = router;
