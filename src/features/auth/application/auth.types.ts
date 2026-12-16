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
}
