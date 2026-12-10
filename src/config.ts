import dotenv from 'dotenv';
import { AppError } from './shared/error';

dotenv.config();

export interface Config {
  databaseUrl: string;
}

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new AppError(500, `${name} is not defined`);
  }
  return value;
}

export function createConfig(): Config {
  return {
    databaseUrl: required('DATABASE_URL'),
  };
}
