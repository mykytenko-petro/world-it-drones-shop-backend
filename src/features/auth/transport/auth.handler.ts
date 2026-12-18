import type { Response } from "express";
import { UnauthorizedError } from "../../../shared/error";
import type { AuthServiceContract } from "../application/auth.types";
import type { AuthHandlerContract } from "./auth.handler.types";

const ACCESS_COOKIE_MAX_AGE_MS = 15 * 60 * 1000;
const REFRESH_COOKIE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

function setAuthCookies(
	res: Response,
	accessToken: string,
	refreshToken: string,
): void {
	res.cookie("accessToken", accessToken, {
		httpOnly: true,
		sameSite: "lax",
		maxAge: ACCESS_COOKIE_MAX_AGE_MS,
	});
	res.cookie("refreshToken", refreshToken, {
		httpOnly: true,
		sameSite: "lax",
		maxAge: REFRESH_COOKIE_MAX_AGE_MS,
	});
}

function clearAuthCookies(res: Response): void {
	res.clearCookie("accessToken");
	res.clearCookie("refreshToken");
}

export function createAuthHandler(
	service: AuthServiceContract,
): AuthHandlerContract {
	return {
		async register(req, res) {
			const { email, password, firstName } = req.body;

			await service.register(email, password, firstName);
			res.status(202).end();
		},

		async login(req, res) {
			const { email, password } = req.body;
			const { id, accessToken, refreshToken } = await service.login(
				email,
				password,
			);

			setAuthCookies(res, accessToken, refreshToken);
			res.status(200).json({ id });
		},

		async refresh(req, res) {
			const token = req.cookies?.["refreshToken"];

			if (typeof token !== "string") {
				throw new UnauthorizedError();
			}

			const { accessToken, refreshToken } = await service.refresh(token);
			setAuthCookies(res, accessToken, refreshToken);
			res.status(204).end();
		},

		async me(_, res) {
			const userId = res.locals["userId"];

			if (typeof userId !== "number") {
				throw new UnauthorizedError();
			}

			const user = await service.me(userId);
			res.status(200).json(user);
		},

		async logout(req, res) {
			const token = req.cookies?.["refreshToken"];

			if (typeof token === "string") {
				await service.logout(token);
			}

			clearAuthCookies(res);
			res.status(204).end();
		},

		async verifyEmail(req, res) {
			const { token } = req.body;
			const result = await service.verifyEmail(token);

			res.status(200).json(result);
		},

		async resendVerification(req, res) {
			const { email } = req.body;

			await service.resendVerification(email);
			res.status(202).end();
		},
	};
}
