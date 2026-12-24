import { once } from 'node:events';
import { createServer } from 'node:http';
import dotenv from 'dotenv';
import app from './app.js';
import { connectDatabase } from './config/db.js';

const host = '127.0.0.1';

async function startServer() {
  dotenv.config({ quiet: true });

  const port = Number(process.env.PORT?.trim() || '5000');

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    console.error('PORT must be a whole number from 1 to 65535.');
    process.exitCode = 1;
    return;
  }

  let database;

  try {
    database = await connectDatabase();
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
    return;
  }

  try {
    const server = createServer(app);
    const listening = once(server, 'listening');

    server.listen(port, host);
    await listening;

    console.log(`DevTrack API listening at http://${host}:${port}`);
  } catch (error) {
    const message = error.code === 'EADDRINUSE'
      ? `Port ${port} is already in use.`
      : 'Could not start the HTTP server.';

    console.error(message);
    process.exitCode = 1;

    try {
      await database.disconnect();
    } catch {
      console.error('Could not close the database connection.');
    }
  }
}

await startServer();