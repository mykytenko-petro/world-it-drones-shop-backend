// import type { PublicUser } from "../../domain/user/entity";
// import type { RefreshRepository } from "../../domain/refresh-session/repository";
// import type { UserRepository } from "../../domain/user/repository";

export interface PasswordHasher {
	hash: (password: string) => Promise<string>;
	verify: (hash: string, password: string) => Promise<boolean>;
}

export interface RefreshTokenHasher {
	hash: (token: string) => string;
}

export interface TokenService {
	signAccessToken: (userId: number) => string;
	signRefreshToken: (userId: number) => string;
	verifyAccessToken: (token: string) => number;
	verifyRefreshToken: (token: string) => number;
	hash: (token: string) => string;
}

export interface AuthServiceContract {
	
}
