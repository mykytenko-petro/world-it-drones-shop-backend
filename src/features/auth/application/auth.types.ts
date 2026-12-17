import type { Request, Response } from "express";

export interface AuthInput {
	email: string;
	password: string;
}

export interface PasswordHasher {
	hash: (password: string) => Promise<string>;
	verify: (hash: string, password: string) => Promise<boolean>;
}

export interface RefreshTokenHasher {
	hash: (token: string) => string;
}

export interface TokenServiceContract {
	signAccessToken: (userId: number) => string;
	signRefreshToken: (userId: number) => string;
	signRegisterToken: (email: string) => string;
	verifyAccessToken: (token: string) => number;
	verifyRefreshToken: (token: string) => number;
	signVerificationToken: (email: string) => string;
	verifyVerificationToken: (token: string) => string;
	hash: (token: string) => string;
}

export interface UserTokens {
	accessToken: string;
	refreshToken: string;
}

export interface AuthServiceDependencies {
	passwords: PasswordHasher;
	tokens: TokenServiceContract;
}

export interface PendingRegisterEntry {
	email: string;
	passwordHash: string;
	expiresAt: number;
}

export interface AuthServiceContract {
	register: (input: AuthInput) => Promise<{ token: string }>;
}


