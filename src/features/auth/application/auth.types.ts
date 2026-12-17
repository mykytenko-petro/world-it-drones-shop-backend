import type { SessionRepository } from "../domain/repository";

export interface TokenServiceContract {
	signAccessToken: (userId: number) => string;
	signRefreshToken: (userId: number) => string;
	verifyAccessToken: (token: string) => number;
	verifyRefreshToken: (token: string) => number;
	signVerificationToken: (email: string) => string;
	verifyVerificationToken: (token: string) => string;
	hash: (token: string) => string;
}

export interface AuthServiceContract {
	resendEmail: (to: string) => Promise<void>;
	refresh: (refreshToken: string) => Promise<UserTokens>;
}

export interface UserTokens {
	accessToken: string;
	refreshToken: string;
}

export interface AuthServiceDependencies {
	repository: {
		findById(id: number): Promise<{ id: number } | null>;
	};
	refreshSessionRepository: Pick<
		SessionRepository,
		"findByTokenHash" | "update"
	>;
	tokenService: TokenServiceContract;
}

export interface PasswordHasher {
	hash(password: string): Promise<string>;
	verify(hash: string, password: string): Promise<boolean>;
}