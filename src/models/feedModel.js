const { db } = require('../database');

const getFeedForUser = (userId, callback) => {
  const query = `
    SELECT p.*, u.username
    FROM posts p
    JOIN users u ON p.user_id = u.id
    WHERE p.user_id IN (SELECT following_id FROM followers WHERE follower_id = ?)
    ORDER BY p.created_at DESC
  `;
  db.all(query, [userId], (err, rows) => {
    if (err) {
      return callback(err);
    }
    callback(null, rows);
  });
};

module.exports = { getFeedForUser };
