import winston from 'winston';
const { combine, timestamp, json, errors } = winston.format;

// Custom format for console output
const consoleFormat = combine(
  winston.format.colorize(),
  winston.format.printf(({ level, message, timestamp, stack }) => {
    return `${timestamp} [${level}]: ${stack || message}`;
  }),
);

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: combine(
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    errors({ stack: true }),
    json(),
  ),
  transports: [
    new winston.transports.Console({
      format: combine(timestamp(), consoleFormat),
    }),
  ],
  levels: {
    ...winston.config.syslog.levels,
    http: 7,
  },
});

export default logger;