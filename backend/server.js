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
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

let connectionPromise = null;

/**
 * Reuse cached MongoDB connection across both local server and Vercel Functions.
 */
async function ensureDatabaseConnection() {
  if (mongoose.connection.readyState === 1) {
    return true;
  }

  const uri = process.env.MONGODB_URI || process.env.MONGODB_UR_MONGODB_URI;
  if (!uri) {
    return false;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(uri, { serverSelectionTimeoutMS: 5000 })
      .finally(() => {
        connectionPromise = null;
      });
  }

  await connectionPromise;
  return mongoose.connection.readyState === 1;
}

// Middleware
app.use(
  cors({
    origin: CLIENT_ORIGIN
  })
);
app.use(express.json());

// Health check endpoint
app.get('/api/health', async (req, res) => {
  try {
    const dbReady = await ensureDatabaseConnection();
    return res.status(dbReady ? 200 : 503).json({
      status: dbReady ? 'ok' : 'degraded',
      database: dbReady ? 'connected' : 'disconnected'
    });
  } catch (error) {
    console.error('Health check MongoDB error:', error.message);
    return res.status(503).json({
      status: 'degraded',
      database: 'disconnected'
    });
  }
});

// Ensure MongoDB connection before handling activity CRUD requests
app.use('/api/activities', async (req, res, next) => {
  try {
    const dbReady = await ensureDatabaseConnection();
    if (!dbReady) {
      return res.status(503).json({ message: 'Database connection is not configured.' });
    }
    return next();
  } catch (error) {
    console.error('API MongoDB error:', error.message);
    return res.status(503).json({ message: 'Unable to connect to the database.' });
  }
});

// Activity REST API routes
app.use('/api/activities', activityRoutes);

// 404 handler for unknown API routes
app.use('/api', (req, res) => {
  return res.status(404).json({ message: 'Requested endpoint was not found.' });
});

// Serve built React frontend when frontend/dist exists (single-server mode)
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
  const uri = process.env.MONGODB_URI || process.env.MONGODB_UR_MONGODB_URI;
  if (!uri) {
    console.error('Missing MONGODB_URI environment variable. Please configure backend/.env.');
    process.exit(1);
  }

  try {
    await ensureDatabaseConnection();
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`ActiveTrack API server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to connect to MongoDB:', error.message);
    process.exit(1);
  }
}

if (require.main === module) {
  startServer();
}

// Export app as default for Vercel Express entrypoint while preserving named helpers
app.app = app;
app.startServer = startServer;
module.exports = app;
