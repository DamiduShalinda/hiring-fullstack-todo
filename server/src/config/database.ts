import mongoose from 'mongoose';
import pino from 'pino';
import { env } from './env';

const logger = pino({ name: 'database' });

mongoose.set('strictQuery', true);

export async function connectDatabase(): Promise<typeof mongoose> {
  const connection = await mongoose.connect(env.mongoUri, {
    autoIndex: env.nodeEnv !== 'production',
    maxPoolSize: 10
  });
  logger.info('MongoDB connected');
  return connection;
}

export async function disconnectDatabase(): Promise<void> {
  await mongoose.disconnect();
  logger.info('MongoDB disconnected');
}
