import { Router } from "express";
import type { AuthHandlerContract } from "./auth.handler.types";

export function createAuthRouter(handler: AuthHandlerContract) {
	const router = Router();

	router.post("/resend-verification", handler.resendVerification);
	router.post("/register", handler.register);

	return router;
}
