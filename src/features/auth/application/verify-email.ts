import jwt from "jsonwebtoken";

export interface TokenService {
	signAccessToken: (userId: number) => string;
	signRefreshToken: (userId: number) => string;
	verifyAccessToken: (token: string) => number;
	verifyRefreshToken: (token: string) => number;
	hash: (token: string) => string;
}

export interface UserTokens {
	accessToken: string;
	refreshToken: string;
}

export interface UserEntity {
	id: number;
	firstName: string;
	lastName?: string | null;
	patronymic?: string | null;
	email: string;
	passwordHash: string;
	phone?: string | null;
}

export interface UserRepository {
	findByEmail: (email: string) => Promise<UserEntity | null>;
	create: (data: Omit<UserEntity, "id">) => Promise<UserEntity>;
}

export interface SessionRepository {
	create: (data: { tokenHash: string; userId: number; expiresAt: Date }) => Promise<void>;
}

interface VerifyEmailPayload {
	firstName: string;
	lastName?: string;
	patronymic?: string;
	email: string;
	passwordHash: string;
	phone?: string;
}

export interface VerifyEmailDeps {
	users: UserRepository;
	sessions: SessionRepository;
	tokens: TokenService;
	emailSecret: string;
}

export function createVerifyEmailUseCase({
	users,
	sessions,
	tokens,
	emailSecret,
}: VerifyEmailDeps) {
	return async function verifyEmail(
		token: string,
	): Promise<{ user: Omit<UserEntity, "passwordHash"> } & UserTokens> {
		// Проверка токена из письма
		const decoded = jwt.verify(token, emailSecret) as VerifyEmailPayload;

		// Проверка зарегестрирован ли пользователь с таким email в бд
		const existingUser = await users.findByEmail(decoded.email);
		if (existingUser) {
			throw new Error("EMAIL_ALREADY_VERIFIED");
		}

		// создание нового пользователя в бд
		const newUser = await users.create({
			firstName: decoded.firstName,
			lastName: decoded.lastName ?? null,
			patronymic: decoded.patronymic ?? null,
			email: decoded.email,
			passwordHash: decoded.passwordHash,
			phone: decoded.phone ?? null,
		});

		//  автоматическая авторизация
		const accessToken = tokens.signAccessToken(newUser.id);
		const refreshToken = tokens.signRefreshToken(newUser.id);
		const tokenHash = tokens.hash(refreshToken);
		const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 дней

		await sessions.create({
			tokenHash,
			userId: newUser.id,
			expiresAt,
		});

		const { passwordHash, ...publicUser } = newUser;

		return {
			user: publicUser,
			accessToken,
			refreshToken,
		};
	};
}
