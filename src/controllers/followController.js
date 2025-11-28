const { followUser, unfollowUser } = require('../models/followModel');

const startFollowing = (req, res) => {
  const followerId = req.user.id;
  const { followingId } = req.body;

  followUser(followerId, followingId, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ message: 'Successfully followed user' });
  });
};

const stopFollowing = (req, res) => {
  const followerId = req.user.id;
  const { followingId } = req.body;

  unfollowUser(followerId, followingId, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(200).json({ message: 'Successfully unfollowed user' });
  });
};

module.exports = { startFollowing, stopFollowing };
