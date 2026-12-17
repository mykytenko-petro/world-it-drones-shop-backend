import type { db } from "../../../prisma/db";
import type { SessionRepository } from "./repository";

export function createRefreshSessionRepository(
	database: typeof db,
): Pick<SessionRepository, "findByTokenHash" | "update"> {
	const sessions = database.orm.public.Sesssion;

	return {
		async findByTokenHash(tokenHash) {
			return sessions.where({ tokenHash }).first();
		},

		async update(oldHash, newHash, expiresAt) {
			const result = await sessions.where({
				tokenHash: oldHash,
			}).update({
				tokenHash: newHash,
				expiresAt,
			});

			return result !== null;
		},
	};
}