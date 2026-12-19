export interface SessionRepositoryContract {
	createSession(
		tokenHash: string,
		userId: number,
		expiresAt: Date,
	): Promise<void>;
	updateSession(
		oldHash: string,
		newHash: string,
		expiresAt: Date,
	): Promise<void>;
	deleteByTokenHash(tokenHash: string): Promise<void>;
}
