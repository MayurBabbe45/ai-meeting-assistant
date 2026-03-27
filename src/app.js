const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

// Initialize the Express app
const app = express();

// Global Middlewares
app.use(helmet()); // Secures HTTP headers
app.use(cors());   // Enables Cross-Origin Resource Sharing
app.use(express.json()); // Parses incoming JSON payloads
app.use(express.urlencoded({ extended: true })); // Parses URL-encoded data
app.use(morgan('dev')); // HTTP request logger

// --- Health Check Route ---
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'AI Meeting Assistant API is running' });
});

// --- API Routes (We will mount our feature routes here later) ---
// const meetingRoutes = require('./modules/meeting/meeting.routes');
// app.use('/api/v1/meetings', meetingRoutes);

// --- Global Error Handler (Fallback) ---
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

module.exports = app;