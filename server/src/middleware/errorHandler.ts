import createHttpError from 'http-errors';
import type { NextFunction, Request, Response } from 'express';
import { env } from '../config/env';

export function notFoundHandler(req: Request, _res: Response, next: NextFunction): void {
  next(createHttpError(404, `Route ${req.originalUrl} not found`));
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (createHttpError.isHttpError(err)) {
    res.status(err.statusCode).json({
      status: 'error',
      message: err.message,
      details: err.expose ? err : undefined
    });
    return;
  }

  if (env.nodeEnv !== 'production') {
    if (err instanceof Error) {
      console.error(err);
    } else {
      console.error('Unknown error', JSON.stringify(err));
    }
  }

  res.status(500).json({
    status: 'error',
    message: 'Something went wrong'
  });
}
