import type { UserEntity } from "./auth.entity";

export interface UserRepository {
	getById(id: number): Promise<UserEntity>;
	getByEmail(email: string): Promise<UserEntity>;
	create(): Promise<UserEntity>;
}
