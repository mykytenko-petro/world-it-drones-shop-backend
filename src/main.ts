import { createApp } from "./app.js";
import { config } from "./config.js";
import { container } from "./container.js";

const app = createApp(container);

const server = app.listen(config.port, () => {
	console.log(`Server is running on http://localhost:${config.port}`);
});

const shutdown = (signal: NodeJS.Signals): void => {
	console.log(`Received ${signal}. Closing server...`);
	server.close(() => {
		process.exit(0);
	});
};

process.once("SIGINT", () => shutdown("SIGINT"));
process.once("SIGTERM", () => shutdown("SIGTERM"));