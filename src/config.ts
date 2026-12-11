export interface Config {
  databaseUrl: string;
}

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is not defined`);
  }
  return value;
}

export function createConfig(): Config {
  return {
    databaseUrl: required('DATABASE_URL'),
  };
}