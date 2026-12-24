import { UnauthorizedError } from "../../../shared/error";
import type { Database } from "../../../shared/types";
import type { SessionRepositoryContract } from "../domain/session.repository";

export function createSessionRepository(
	db: Database,
): SessionRepositoryContract {
	return {
		async createSession(tokenHash, userId, expiresAt) {
			await db.orm.public.Session.create({
				tokenHash,
				userId,
				expiresAt,
			});
		},

		async updateSession(oldHash, newHash, expiresAt) {
			const result = await db.orm.public.Session.where({
				tokenHash: oldHash,
			})
				.where((s) => s.expiresAt.gt(new Date()))
				.updateFirst({
					tokenHash: newHash,
					expiresAt,
				});

			if (!result) {
				throw new UnauthorizedError();
			}
		},

		async deleteByTokenHash(tokenHash) {
			await db.orm.public.Session.where({ tokenHash }).deleteFirst();
		},
	};
}