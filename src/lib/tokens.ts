import { createHash, randomUUID } from "node:crypto";
import "dotenv/config";
import jwt from "jsonwebtoken";
import type { TokenSignerContract } from "../features/auth";
import { UnauthorizedError } from "../shared/error";

export function createTokenSigner(
	accessSecret: string,
	refreshSecret: string,
	verifySecret: string,
): TokenSignerContract {
	return {
		signAccessToken(userId) {
			return jwt.sign({}, accessSecret, {
				algorithm: "HS256",
				subject: String(userId),
				expiresIn: "15m",
			});
		},
		signRefreshToken(userId) {
			return jwt.sign({ type: "refresh" }, refreshSecret, {
				algorithm: "HS256",
				subject: String(userId),
				jwtid: randomUUID(),
				expiresIn: "7d",
			});
		},
		verifyAccessToken(token) {
			try {
				const payload = jwt.verify(token, accessSecret, {
					algorithms: ["HS256"],
				});
				if (
					typeof payload === "string" ||
					typeof payload.sub !== "string"
				) {
					throw new Error();
				}
				const userId = Number(payload.sub);
				return userId;
			} catch (_error) {
				throw new UnauthorizedError("INVALID_ACCESS_TOKEN");
			}
		},
		verifyRefreshToken(token) {
			try {
				const payload = jwt.verify(token, refreshSecret, {
					algorithms: ["HS256"],
				});
				if (
					typeof payload === "string" ||
					typeof payload.sub !== "string" ||
					payload["type"] !== "refresh"
				) {
					throw new Error();
				}
				const userId = Number(payload.sub);
				return userId;
			} catch (_error) {
				throw new UnauthorizedError("INVALID_REFRESH_TOKEN");
			}
		},
		signVerificationToken(email) {
			const modifiedEmail = email;

			return jwt.sign({}, verifySecret, {
				algorithm: "HS256",
				subject: modifiedEmail,
				expiresIn: "30m",
			});
		},
		verifyVerificationToken(token) {
			try {
				const payload = jwt.verify(token, verifySecret, {
					algorithms: ["HS256"],
				});
				
				if (
					typeof payload === "string" ||
					typeof payload.sub !== "string"
				) {
					throw new Error();
				}

				const email = payload.sub;
				
				if (!email) {
					throw new Error();
				}
				
				return email;
			} catch (_error) {
				throw new UnauthorizedError("INVALID_VERIFICATION_TOKEN");
			}
		},
		hash(token) {
			return createHash("sha256").update(token).digest("hex");
		},
	};
}
