import type { AuthHandlerContract } from "./auth.handler.types";
import type { AuthServiceContract } from "../application/auth.types";
import { readRefreshToken, setAuthTokens } from "./auth.cookies";
import { UnauthorizedError } from "../../../shared/error";

export function createAuthHandler(
	service: Pick<AuthServiceContract, "refresh">,
): AuthHandlerContract {
	return {
		resendVerification(req, res) {
			return res.status(200).end();
		},

		async refresh(req, res) {
			const refreshToken = readRefreshToken(req);

			if (!refreshToken) {
				throw new UnauthorizedError();
			}

			const tokens = await service.refresh(refreshToken);

			setAuthTokens(res, tokens);

			res.status(200).json({
				message: "Tokens updated",
			});
		},
	};
}