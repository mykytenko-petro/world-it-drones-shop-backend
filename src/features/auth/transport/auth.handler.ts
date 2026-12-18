import type { AuthServiceContract } from "../application/auth.types";
import type { AuthHandlerContract } from "./auth.handler.types";

export function createAuthHandler(service: AuthServiceContract): AuthHandlerContract {
	return {
		resendVerification(req, res) {
			return res.status(200).end();
		},
	};
}
