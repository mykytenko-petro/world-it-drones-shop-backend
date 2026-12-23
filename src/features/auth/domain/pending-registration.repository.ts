import type { PendingRegistrationEntity } from "./pending-registration.entity";

export interface PendingRegistrationRepositoryContract {
	createPendingRegistration(
		email: string,
		passwordHash: string,
		firstName: string,
		lastSentAt: number,
		ttlSeconds: number,
	): Promise<void>;
	findPendingRegistrationByEmail(
		email: string,
	): Promise<PendingRegistrationEntity | null>;
	deletePendingRegistrationByEmail(email: string): Promise<void>;
}
