import type { AuthHandlerContract } from "./auth.handler.types";

export function createAuthHandler(): AuthHandlerContract {
	return {
		resendVerification(_req, res) {
			return res.status(200).end();
		},
	};
}
