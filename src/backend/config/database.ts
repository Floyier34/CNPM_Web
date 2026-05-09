// ─── MongoDB Connection ──────────────────────────────────────────────────────
// Connects to MongoDB Atlas using the MONGO_URI environment variable.
// Logs connection status and handles disconnection events.
// ───────────────────────────────────────────────────────────────────────────────

import mongoose from 'mongoose';

/**
 * Establishes a connection to MongoDB.
 * Exits the process with code 1 if the connection fails.
 */
export const connectDB = async (): Promise<void> => {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/smart_parking';

  try {
    const conn = await mongoose.connect(uri);
    console.log(`✅ MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error);
    process.exit(1);
  }

  mongoose.connection.on('disconnected', () => {
    console.warn('⚠️  MongoDB disconnected. Attempting reconnect...');
  });

  mongoose.connection.on('error', (err) => {
    console.error('❌ MongoDB error:', err);
  });
};
