import { type RequestHandler, Router } from "express";
import { validate } from "../../../shared/middleware/validate";
import type { AuthHandlerContract } from "./auth.handler.types";
import {
	loginBodySchema,
	registerBodySchema,
	resendVerificationBodySchema,
	verifyEmailBodySchema,
} from "./auth.schema";

export function createAuthRouter(
	handler: AuthHandlerContract,
	requireAuth: RequestHandler,
) {
	const router = Router();

	router.post(
		"/register",
		validate({ body: registerBodySchema }),
		handler.register,
	);
	router.post(
		"/login",
		validate({ body: loginBodySchema }),
		handler.login,
	);
	router.post("/refresh", handler.refresh);
	router.get("/me", requireAuth, handler.me);
	router.get("/logout", handler.logout);
	router.post(
		"/verify-email",
		validate({ body: verifyEmailBodySchema }),
		handler.verifyEmail,
	);
	router.post(
		"/resend-verification",
		validate({ body: resendVerificationBodySchema }),
		handler.resendVerification,
	);

	return router;
}
