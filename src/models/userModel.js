const { db } = require('../database');
const bcrypt = require('bcrypt');

const saltRounds = 10;

const createUser = (username, password, email, callback) => {
  bcrypt.hash(password, saltRounds, (err, hash) => {
    if (err) {
      return callback(err);
    }
    db.run('INSERT INTO users (username, password, email) VALUES (?, ?, ?)', [username, hash, email], function (err) {
      if (err) {
        return callback(err);
      }
      callback(null, { id: this.lastID });
    });
  });
};

const findUserByUsername = (username, callback) => {
  db.get('SELECT * FROM users WHERE username = ?', [username], (err, user) => {
    if (err) {
      return callback(err);
    }
    callback(null, user);
  });
};

module.exports = { createUser, findUserByUsername };
