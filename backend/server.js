const fs = require('fs');
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const activityRoutes = require('./routes/activityRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

// Middleware
app.use(
  cors({
    origin: CLIENT_ORIGIN
  })
);
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  const dbReady = mongoose.connection.readyState === 1;
  return res.status(dbReady ? 200 : 503).json({
    status: dbReady ? 'ok' : 'degraded',
    database: dbReady ? 'connected' : 'disconnected'
  });
});

// Activity REST API routes
app.use('/api/activities', activityRoutes);

// 404 handler for unknown API routes
app.use('/api', (req, res) => {
  return res.status(404).json({ message: 'Requested endpoint was not found.' });
});

// Serve built React frontend in single-server production mode when frontend/dist exists
const frontendDistPath = path.resolve(__dirname, '../frontend/dist');
if (fs.existsSync(frontendDistPath)) {
  app.use(express.static(frontendDistPath));
  app.get('*', (req, res) => {
    return res.sendFile(path.join(frontendDistPath, 'index.html'));
  });
} else {
  app.use((req, res) => {
    return res.status(404).json({ message: 'Requested endpoint was not found.' });
  });
}

// Centralized error handler (never expose technical stack traces to clients)
app.use((err, req, res, _next) => {
  console.error('Server error:', err.message);
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid JSON request body.' });
  }
  return res.status(500).json({ message: 'An unexpected server error occurred. Please try again later.' });
});

async function startServer() {
  if (!MONGODB_URI) {
    console.error('Missing MONGODB_URI environment variable. Please configure backend/.env.');
    process.exit(1);
  }

  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`ActiveTrack API server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to connect to MongoDB:', error.message);
    process.exit(1);
  }
}

// Export app for testing and start server only when run directly
if (require.main === module) {
  startServer();
}

module.exports = { app, startServer };
