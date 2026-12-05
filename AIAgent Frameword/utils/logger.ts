import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import pino from 'pino';
import { environment } from '../config/environment';

const logDirectory = resolve(process.cwd(), 'logs');
mkdirSync(logDirectory, { recursive: true });

export const logger = pino(
  { level: environment.logLevel },
  pino.destination(resolve(logDirectory, 'test-run.log'))
);
