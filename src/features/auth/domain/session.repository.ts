import type { SessionEntity } from "./session.entity";

export interface SessionRepository {
	findByTokenHash(tokenHash: string): Promise<SessionEntity>;
	create(): Promise<SessionEntity>; // TODO: make positional parameters
	deleteByTokenHash(tokenHash: string): Promise<void>;
	deleteByUserId(userId: number): Promise<void>;
}
