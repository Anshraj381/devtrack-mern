import express from 'express';

const app = express();

// Parse incoming JSON requests
app.use(express.json());

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Handle unknown routes
app.use((_req, res) => {
  res.status(404).json({
    message: 'Route not found.'
  });
});

// Global error handling
app.use((error, _req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  const status = error.status;

  if (Number.isInteger(status) && status >= 400 && status < 500) {
    return res.status(status).json({
      message: 'Invalid request.'
    });
  }

  return res.status(500).json({
    message: 'Internal server error.'
  });
});

export default app;