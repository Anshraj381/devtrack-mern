
import express from 'express';
import issueRouter from './routes/issues.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/api/issues', issueRouter);

app.use((_req, res) => {
  res.status(404).json({
    message: 'Route not found.'
  });
});

app.use(errorHandler);

export default app;
