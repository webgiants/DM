const express = require('express');
const dotenv = require('dotenv');
const { setupDatabase } = require('./src/database');
const authRoutes = require('./src/routes/authRoutes');
const postRoutes = require('./src/routes/postRoutes');
const followRoutes = require('./src/routes/followRoutes');
const engagementRoutes = require('./src/routes/engagementRoutes');
const feedRoutes = require('./src/routes/feedRoutes');

dotenv.config();
try {
  setupDatabase();
  console.log('Database setup successful.');
} catch (error) {
  console.error('Database setup failed:', error);
  process.exit(1);
}

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static('public'));
app.use(express.json());

// Logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api', followRoutes);
app.use('/api/posts', engagementRoutes);
app.use('/api', feedRoutes);

app.get('/', (req, res) => {
  res.send('Welcome to DM!');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
