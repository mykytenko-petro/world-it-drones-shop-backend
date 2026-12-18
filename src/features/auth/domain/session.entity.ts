export interface SessionEntity {
	id: number;
	tokenHash: string;
	userId: number;
	createdAt: Date;
	expiresAt: Date;
}
