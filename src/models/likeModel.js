const { db } = require('../database');

const likePost = (userId, postId, callback) => {
  db.run('INSERT INTO likes (user_id, post_id) VALUES (?, ?)', [userId, postId], function (err) {
    if (err) {
      return callback(err);
    }
    callback(null, { id: this.lastID });
  });
};

const unlikePost = (userId, postId, callback) => {
  db.run('DELETE FROM likes WHERE user_id = ? AND post_id = ?', [userId, postId], function (err) {
    if (err) {
      return callback(err);
    }
    callback(null, { changes: this.changes });
  });
};

module.exports = { likePost, unlikePost };
