require('dotenv').config(); // Load environment variables first
const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 8080;

// Connect to Database
connectDB();

// Start the server
const server = app.listen(PORT, () => {
  console.log(`Server is running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});

// Handle unhandled promise rejections (e.g., failed DB connection after initial load)
process.on('unhandledRejection', (err, promise) => {
  console.error(`Unhandled Rejection: ${err.message}`);
  // Close server & exit process
  server.close(() => process.exit(1));
});