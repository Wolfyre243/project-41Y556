import 'dotenv/config';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import helmet from 'helmet';
import express from 'express';
import type { Request, Response } from 'express';
import {
  globalErrorHandler,
  notFoundHandler,
} from './middleware/errors.middleware';
import {
  getLoggerStartTime,
  loggerMiddleware,
} from './middleware/logger.middleware';
import generateRouter from './features/generate/generate.route';

const port = process.env.PORT || 5175;

const app = express();

// Middleware
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(helmet());
app.use(
  helmet.contentSecurityPolicy({
    useDefaults: true,
    directives: {
      connectSrc: ["'self'"],
    },
  }),
);

// Logging
app.use(getLoggerStartTime);
app.use(loggerMiddleware);

// Routers
app.use('/generate', generateRouter);

app.get('/', (req: Request, res: Response) => {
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
