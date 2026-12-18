import type { UserEntity } from "./auth.entity";

export interface AuthRepositoryContract {
	createUser: (
		email: string,
		passwordHash: string,
		firstName: string,
	) => Promise<UserEntity>;
	getUserByEmail: (email: string) => Promise<UserEntity | null>;
	getUserById: (id: number) => Promise<UserEntity>;
}
