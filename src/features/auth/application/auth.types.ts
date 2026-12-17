// import type { PublicUser } from "../../domain/user/entity";
// import type { RefreshRepository } from "../../domain/refresh-session/repository";
// import type { UserRepository } from "../../domain/user/repository";

import type { Request, Response } from "express";

export interface AuthInput
{
	email: string;
//	email: string;
	password: string;
}

export interface PasswordHasher
{
	hash: (password: string) => Promise<string>;
	verify: (hash: string, password: string) => Promise<boolean>;
}

export interface RefreshTokenHasher
{
	hash: (token: string) => string;
}

export interface TokenService
{
	signAccessToken: (userId: number) => string;
	signRefreshToken: (userId: number) => string;
	signRegisterToken: (email: string) => string;
	verifyAccessToken: (token: string) => number;
	verifyRefreshToken: (token: string) => number;
	hash: (token: string) => string;
}

export interface UserTokens
{
	accessToken: string;
	refreshToken: string;
}

export interface AuthServiceDependencies
{
//	users: UserRepository, 
//	sessions: RefreshRepository,
	passwords: PasswordHasher,
	tokens: TokenService
}

export interface PendingRegisterEntry
{
	email: string;
	passwordHash: string;
	expiresAt: number;
}

export interface AuthServiceContract
{
	register: (input: AuthInput) => Promise<{ token: string }>;
}

export interface AuthHeaderContract
{
	register: (
		req: Request<Record<string, string>, unknown, AuthInput>,
		res: Response,
	) => Promise<void>;
}

// export interface UserService {
// 	register: (input: AuthInput) => Promise<PublicUser>;
// 	login: (input: AuthInput) => Promise<{ user: PublicUser } & UserTokens>;
// 	refresh: (refreshToken: string) => Promise<UserTokens>;
// 	me: (userId: number) => Promise<PublicUser>;
// 	logout: (refreshToken?: string) => Promise<void>;
// }