import type { RequestHandler } from "express";
import { readAccessToken } from "../../features/auth/transport/auth.cookies";
import { UnauthorizedError } from "../error";

export function createRequireAuth(
	verifyAccessToken: (token: string) => number,
): RequestHandler {
	return (req, res, next) => {
		const token = readAccessToken(req);

		if (!token) {
			throw new UnauthorizedError();
		}
		try {
			res.locals["userId"] = verifyAccessToken(token);
		} catch {
			throw new UnauthorizedError();
		}
		next();
	};
}