export interface PendingRegistrationEntity {
	email: string;
	passwordHash: string;
	firstName: string;
	lastSentAt: number;
	expiresAt: number;
}
