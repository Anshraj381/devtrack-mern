import mongoose from 'mongoose';
import { setServers } from 'node:dns/promises';

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI?.trim();

  if (!uri) {
    throw new Error('MONGODB_URI is required.');
  }

  const dnsServers = process.env.DEVTRACK_DNS_SERVERS
    ?.split(',')
    .map(server => server.trim())
    .filter(Boolean);

  try {
    if (dnsServers?.length) {
      setServers(dnsServers);
      console.log('Custom DNS configuration applied');
    }

    return await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000
    });

  } catch (error) {
    console.error('Database error type:', error.name);
    console.error('Database error code:', error.code);

    throw new Error(
      'Could not connect to MongoDB. Check your Atlas and network settings.'
    );
  }
}