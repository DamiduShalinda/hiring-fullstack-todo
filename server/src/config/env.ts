import 'dotenv/config';
import { z } from 'zod';

const envSchema = z
  .object({
    NODE_ENV: z
      .enum(['development', 'test', 'production'])
      .default('development'),
    PORT: z
      .string()
      .optional()
      .transform((value) => {
        const fallback = 4000;
        if (!value) return fallback;
        const parsed = Number(value);
        return Number.isFinite(parsed) ? parsed : fallback;
      }),
    MONGODB_URI: z
      .string()
      .min(1, 'MONGODB_URI is required')
      .default('mongodb://127.0.0.1:27017/hiring-fullstack-todo'),
    CLIENT_ORIGIN: z.string().optional()
  })
  .transform((fields) => ({
    nodeEnv: fields.NODE_ENV,
    port: fields.PORT ?? 4000,
    mongoUri: fields.MONGODB_URI,
    clientOrigins: (fields.CLIENT_ORIGIN ?? 'http://localhost:5173')
      .split(',')
      .map((origin) => origin.trim())
      .filter(Boolean)
  }));

export const env = envSchema.parse(process.env);
