import { Request, Response, NextFunction } from 'express';

// Higher order function that wraps async route handlers to catch errors
export const catchAsync = (fn: (req: Request, res: Response, next?: NextFunction) => Promise<any>) => (req: Request, res: Response, next?: NextFunction) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};