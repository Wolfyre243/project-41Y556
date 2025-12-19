import type { Request, Response, NextFunction } from 'express';
import { APIError } from '../classes/APIError';
import logger from '../lib/logger';

export const notFoundHandler = (req: Request, res: Response, next: NextFunction) => {
  logger.warning(`Route not found: ${req.method} ${req.path}`);
  next(new APIError(`Resource not found - ${req.originalUrl}`, 404));
};

// eslint-disable-next-line no-unused-vars
export const globalErrorHandler = (err: APIError, req: Request, res: Response, next: NextFunction) => {
  // Set default values
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  // Enhanced response
  let response = {
    status: err.status,
    message: err.statusCode != 500 ? err.message : 'Internal Server Error',
  };

  // Show stack trace in dev only for easier debugging
  if (process.env.NODE_ENV === 'development') {
    (response as any).stack = err.stack;
  }

  if (err instanceof SyntaxError && err.statusCode === 400 && 'body' in err) {
    err.statusCode = 400;
    err.status = 'fail';
    response.message = 'Invalid JSON body!';
  }

  if (err.statusCode != 500) {
    logger.error(err.message);
  } else {
    logger.error('Server error', {
      message: err.message,
      stack: err.stack,
      path: req.path,
    });
  }

  // Send response
  res.status(err.statusCode).json(response);
};
