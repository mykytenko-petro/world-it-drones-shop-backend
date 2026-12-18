export interface SessionEntity {
	id: number;

	tokenHash: string;
	createdAt: Date;
	expiresAt: Date;
	
	userId: number;
}
