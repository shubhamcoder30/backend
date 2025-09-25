const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Hello Backend Service',
    status: 'success',
    timestamp: new Date().toISOString()
  });
});

app.get('/hello', (req, res) => {
  const { name } = req.query;
  const greeting = name ? `Hello, ${name}!` : 'Hello, World!';
  
  res.json({
    message: greeting,
    status: 'success',
    timestamp: new Date().toISOString()
  });
});

app.post('/hello', (req, res) => {
  const { name } = req.body;
  const greeting = name ? `Hello, ${name}!` : 'Hello, World!';
  
  res.json({
    message: greeting,
    status: 'success',
    timestamp: new Date().toISOString()
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    message: 'Route not found',
    status: 'error',
    timestamp: new Date().toISOString()
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: 'Something went wrong!',
    status: 'error',
    timestamp: new Date().toISOString()
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/health`);
  console.log(`👋 Hello endpoint: http://localhost:${PORT}/hello`);
});

module.exports = app;
