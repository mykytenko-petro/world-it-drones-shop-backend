import { type RequestHandler, Router } from "express";
import type { AuthHandlerContract } from "./auth.handler.types";

export function createAuthRouter(
	handler: AuthHandlerContract,
	requireAuth: RequestHandler,
) {
	const router = Router();

	router.post("/resend-verification", handler.resendVerification);
	router.post("/refresh", handler.refresh);

	return router;
}