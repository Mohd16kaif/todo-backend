// Entry point - sets up Express app, connects DB, mounts routes
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authMiddleware = require('./middleware/auth');

const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

// Simple health check route, useful to confirm the server is up
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Todo API is running' });
});

// Public routes
app.use('/api/auth', authRoutes);

// Protected routes - authMiddleware runs before every task route
app.use('/api/tasks', authMiddleware, taskRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
