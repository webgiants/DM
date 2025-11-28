const { createPost, findPostById, deletePostById } = require('../models/postModel');

const createNewPost = (req, res) => {
  const { imageUrl, caption } = req.body;
  const userId = req.user.id;
  createPost(userId, imageUrl, caption, (err, post) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ message: 'Post created successfully', postId: post.id });
  });
};

const deletePost = (req, res) => {
  const postId = req.params.id;
  const userId = req.user.id;

  findPostById(postId, (err, post) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }
    if (post.user_id !== userId) {
      return res.status(403).json({ error: 'You are not authorized to delete this post' });
    }
    deletePostById(postId, (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(200).json({ message: 'Post deleted successfully' });
    });
  });
};

module.exports = { createNewPost, deletePost };
