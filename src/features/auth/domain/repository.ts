import type { User, Session } from "./entity";

export interface UserRepository {
	findById(id: number): Promise<User>;
	findByEmail(email: string): Promise<User>;
	create(): Promise<User>; // TODO: make positional parameters
}

export interface SessionRepository {
	findByTokenHash(tokenHash: string): Promise<Session | null>;
	create(): Promise<Session>; // TODO: make positional parameters
	deleteByTokenHash(tokenHash: string): Promise<void>;
	deleteByUserId(userId: number): Promise<void>;
	update(
		oldHash: string,
		newHash: string,
		expiresAt: Date,
	): Promise<boolean>;
}