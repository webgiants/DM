const { db } = require('../database');

const createPost = (userId, imageUrl, caption, callback) => {
  db.run('INSERT INTO posts (user_id, image_url, caption) VALUES (?, ?, ?)', [userId, imageUrl, caption], function (err) {
    if (err) {
      return callback(err);
    }
    callback(null, { id: this.lastID });
  });
};

const findPostById = (postId, callback) => {
  db.get('SELECT * FROM posts WHERE id = ?', [postId], (err, post) => {
    if (err) {
      return callback(err);
    }
    callback(null, post);
  });
};

const deletePostById = (postId, callback) => {
  db.run('DELETE FROM posts WHERE id = ?', [postId], function (err) {
    if (err) {
      return callback(err);
    }
    callback(null, { changes: this.changes });
  });
};

module.exports = { createPost, findPostById, deletePostById };
