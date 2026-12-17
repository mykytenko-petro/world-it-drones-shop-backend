import { createHash, randomUUID } from "node:crypto";
import "dotenv/config";
import jwt from "jsonwebtoken";
import type { TokenServiceContract } from "../features/auth/application/auth.types";

export function createTokenService(
	accessSecret: string,
	refreshSecret: string,
	verifySecret: string,
): TokenServiceContract {
	return {
		signAccessToken(userId: number): string {
			return jwt.sign({}, accessSecret, {
				algorithm: "HS256",
				subject: String(userId),
				expiresIn: "15m",
			});
		},
		signRefreshToken(userId: number): string {
			return jwt.sign({ type: "refresh" }, refreshSecret, {
				algorithm: "HS256",
				subject: String(userId),
				jwtid: randomUUID(),
				expiresIn: "7d",
			});
		},
		signRegisterToken(email: string): string {
			return jwt.sign({ purpose: "register" }, registerSecret, {
				algorithm: "HS256",
				subject: email,
				expiresIn: "30m",
			});
		},
		verifyAccessToken(token: string): number {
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
			}
			catch (_error) {
				throw new Error("INVALID_ACCESS_TOKEN");
			}
		},
		verifyRefreshToken(token: string): number {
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
			}
			catch (_error) {
				throw new Error("INVALID_REFRESH_TOKEN");
			}
		},
		signVerificationToken(email: string) {
			const modifiedEmail = email.trim().toLowerCase();
			return jwt.sign({}, verifySecret, {
				algorithm: "HS256",
				subject: modifiedEmail,
				expiresIn: "30m",
			});
		},
		verifyVerificationToken(token: string): string {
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
				const email = payload.sub.trim().toLowerCase();
				if (!email) {
					throw new Error();
				}
				return email;
			} catch (_error) {
				throw new Error("INVALID_VERIFICATION_TOKEN");
			}
		},
		hash(token: string): string {
			return createHash("sha256").update(token).digest("hex");
		},
	};
}
