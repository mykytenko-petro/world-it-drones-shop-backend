import type { PendingRegistrationEntity } from "../domain/pending-registration.entity";
import type { PendingRegistrationRepositoryContract } from "../domain/pending-registration.repository";

export function createPendingRegistrationRepository(): PendingRegistrationRepositoryContract {
	const store: Map<string, PendingRegistrationEntity> = new Map();

	return {
		async createPendingRegistration(
			email,
			passwordHash,
			firstName,
			lastSentAt,
			ttlSeconds,
		) {
			store.set(email, {
				email,
				passwordHash,
				firstName,
				lastSentAt,
				expiresAt: Date.now() + 1000 * ttlSeconds,
			});
		},

		async findPendingRegistrationByEmail(email) {
			const entry = store.get(email);

			if (!entry) return null;

			if (entry.expiresAt <= Date.now()) {
				store.delete(email);

				return null;
			}

			return entry;
		},

		async deletePendingRegistrationByEmail(email) {
			store.delete(email);
		},
	};
}
