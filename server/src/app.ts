import express, { Request, Response, NextFunction } from 'express';
import { globalErrorHandler, notFoundHandler } from './middleware/errors.middleware';

const port = process.env.PORT || 5175;


const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    message: 'All systems operational',
  });
});

// Error handling
app.use(notFoundHandler);
app.use(globalErrorHandler);

const server = app.listen(port, () => {
  console.log(`🚀 Server listening at http://localhost:${port}!`);
});
server.on('error', console.error);