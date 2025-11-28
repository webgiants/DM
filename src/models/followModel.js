const { db } = require('../database');

const followUser = (followerId, followingId, callback) => {
  db.run('INSERT INTO followers (follower_id, following_id) VALUES (?, ?)', [followerId, followingId], function (err) {
    if (err) {
      return callback(err);
    }
    callback(null, { id: this.lastID });
  });
};

const unfollowUser = (followerId, followingId, callback) => {
  db.run('DELETE FROM followers WHERE follower_id = ? AND following_id = ?', [followerId, followingId], function (err) {
    if (err) {
      return callback(err);
    }
    callback(null, { changes: this.changes });
  });
};

module.exports = { followUser, unfollowUser };
