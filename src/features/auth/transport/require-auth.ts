import type { RequestHandler } from "express";
import { UnauthorizedError } from "../../../shared/error";

export function createRequireAuth(
	verifyAccessToken: (token: string) => number,
): RequestHandler {
	return (req, res, next) => {
		const token = req.cookies?.accessToken;

		if (typeof token !== "string") {
			next(new UnauthorizedError());
			return;
		}

		try {
			const userId = verifyAccessToken(token);
			res.locals["userId"] = userId;
			next();
		} catch {
			next(new UnauthorizedError());
		}
	};
}
