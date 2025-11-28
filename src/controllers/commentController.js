const { addComment } = require('../models/commentModel');

const addCommentToPost = (req, res) => {
  const userId = req.user.id;
  const postId = req.params.id;
  const { comment } = req.body;

  addComment(userId, postId, comment, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ message: 'Comment added successfully', commentId: result.id });
  });
};

module.exports = { addCommentToPost };
