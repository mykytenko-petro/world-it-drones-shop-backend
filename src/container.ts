import type { Config } from "./config";
import { createPasswordHasher } from "./lib/password";
import { createTokenSigner } from "./lib/tokens";
import { createAuthRouter } from "./features/auth";
import type { UserEntity, UserRepository, SessionRepository } from "./features/auth/application/verify-email";

export function createContainer(config: Config) {
	// lib
	const passwordHasher = createPasswordHasher(config.passwordPepper);
	const tokenSigner = createTokenSigner(
		config.jwtAccessSecret,
		config.jwtRefreshSecret,
	);

	// Репозиторії
	const usersStore: UserEntity[] = [];
	const sessionsStore: { tokenHash: string; userId: number; expiresAt: Date }[] = [];

	const userRepository: UserRepository = {
		findByEmail: async (email) => usersStore.find((u) => u.email === email) ?? null,
		create: async (data) => {
			const newUser: UserEntity = { id: usersStore.length + 1, ...data };
			usersStore.push(newUser);
			return newUser;
		},
	};

	const sessionRepository: SessionRepository = {
		create: async (data) => {
			sessionsStore.push(data);
		},
	};

	// routers
	const authRouter = createAuthRouter({
		users: userRepository,
		sessions: sessionRepository,
		tokens: tokenSigner,
		emailSecret: config.jwtAccessSecret,
	});

	return {
		routers: {
			auth: authRouter,
		},
	};
}
