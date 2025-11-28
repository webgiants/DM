const { likePost, unlikePost } = require('../models/likeModel');

const addLikeToPost = (req, res) => {
  const userId = req.user.id;
  const postId = req.params.id;

  likePost(userId, postId, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ message: 'Post liked successfully' });
  });
};

const removeLikeFromPost = (req, res) => {
  const userId = req.user.id;
  const postId = req.params.id;

  unlikePost(userId, postId, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(200).json({ message: 'Post unliked successfully' });
  });
};

module.exports = { addLikeToPost, removeLikeFromPost };
