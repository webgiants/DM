const { db } = require('../database');

const addComment = (userId, postId, comment, callback) => {
  db.run('INSERT INTO comments (user_id, post_id, comment) VALUES (?, ?, ?)', [userId, postId, comment], function (err) {
    if (err) {
      return callback(err);
    }
    callback(null, { id: this.lastID });
  });
};

module.exports = { addComment };
