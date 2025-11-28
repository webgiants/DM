const { getFeedForUser } = require('../models/feedModel');

const getUserFeed = (req, res) => {
  const userId = req.user.id;
  getFeedForUser(userId, (err, feed) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(200).json(feed);
  });
};

module.exports = { getUserFeed };
