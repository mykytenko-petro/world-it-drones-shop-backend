export interface AuthServiceContract {
	register: (
		email: string,
		password: string,
		firstName: string
	) => Promise<{
		id: number;
	}>;
	login: (
		email: string,
		password: string,
	) => Promise<{
		id: number,
		accessToken: string;
		refreshToken: string;
	}>;
	refresh: (refreshToken: string) => Promise<{
		accessToken: string;
		refreshToken: string;
	}>;
	me: (id: number) => Promise<{
		id: number;
		email: string;
	}>;
	logout: (refreshToken: string) => Promise<void>;
	resendEmail: (to: string) => Promise<void>;
}

export interface PasswordHasherContract {
	hashPassword: (password: string) => Promise<string>;
	verifyPassword: (hash: string, password: string) => Promise<boolean>;
}

export interface TokenSignerContract {
	signAccessToken: (userId: number) => string;
	signRefreshToken: (userId: number) => string;
	verifyAccessToken: (token: string) => number;
	verifyRefreshToken: (token: string) => number;
	signVerificationToken: (email: string) => string;
	verifyVerificationToken: (token: string) => string;
	hash: (token: string) => string;
}

export interface EmailSenderContract {
	sendVerificationEmail: (
		to: string,
		verificationToken: string,
	) => Promise<void>;
}
