import { createHash, randomUUID } from "node:crypto";
import "dotenv/config";
import jwt from "jsonwebtoken";
import type { TokenService } from "../features/auth/application/auth.types";

export function createTokenSigner(
	accessSecret: string,
	refreshSecret: string,
): TokenService {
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
			} catch (_error) {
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
			} catch (_error) {
				throw new Error("INVALID_REFRESH_TOKEN");
			}
		},
		hash(token: string): string {
			return createHash("sha256").update(token).digest("hex");
		},
	};
}
