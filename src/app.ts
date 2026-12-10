import cookieParser from "cookie-parser";
import cors from "cors";
import express, {
	type Application,
	type NextFunction,
	type Request,
	type Response,
} from "express";
import type { Container } from "./container.js";

export type AppDependencies = Container;

export const createApp = (dependencies: AppDependencies): Application => {
	const app = express();

	app.use(
		cors({
			origin: true,
			credentials: true,
		}),
	);
	app.use(express.json());
	app.use(express.urlencoded({ extended: true }));
	app.use(cookieParser());

	app.get("/health", (_request, response) => {
		response.status(200).json({
			status: "ok",
			database: dependencies.db ? "configured" : "missing",
		});
	});

	app.use(
		(
			error: unknown,
			_request: Request,
			response: Response,
			_next: NextFunction,
		) => {
			const status =
				typeof error === "object" &&
				error !== null &&
				"status" in error &&
				typeof error.status === "number"
					? error.status
					: 500;

			response.status(status).json({
				error: status >= 500 ? "Internal server error" : "Request failed",
			});
		},
	);

	return app;
};

export default createApp;