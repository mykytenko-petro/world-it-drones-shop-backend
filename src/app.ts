import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import type { Config } from "./config";
import { createContainer } from "./container";
import { errorHandler } from "./shared/middleware/error-handler";
import { db } from "./prisma/db";

export function createApp(config: Config) {
	const { routers } = createContainer(config, db);
	const app = express();

	app.use(
		cors({
			origin: config.corsOrigin,
			credentials: true,
		}),
	);
	app.use(express.json());
	app.use(cookieParser());

	app.use("/auth", routers.authRouter);

	app.use(errorHandler);
	app.use(cookieParser());
	app.use(cors({
  			origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  			credentials: true,
		}),
	);

	return app;
}


