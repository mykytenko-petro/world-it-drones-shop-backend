import "dotenv/config";

const parsePort = (value: string | undefined): number => {
	const port = Number(value ?? "3000");

	if (!Number.isInteger(port) || port < 1 || port > 65535) {
		throw new Error("PORT must be an integer between 1 and 65535");
	}

	return port;
};

export type Config = {
	port: number;
	databaseUrl: string | undefined;
};

export const config: Config = {
	port: parsePort(process.env["PORT"]),
	databaseUrl: process.env["DATABASE_URL"],
};

export default config;