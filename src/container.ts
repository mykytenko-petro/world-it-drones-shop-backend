import type { Config } from "./config";
import { createAuthHandler, createAuthRouter } from "./features/auth";
import { createEmailService } from "./lib/email";
import { createPasswordHasher } from "./lib/password";
import { createTokenService } from "./lib/tokens";
import { db } from "./prisma/db";
import { createAuthService } from "./features/auth/application/auth";
import { createRefreshSessionRepository } from "./features/auth/domain/refresh-session";
import { createRequireAuth } from "./shared/middleware/require-auth";

export function createContainer(config: Config) {
	// lib
	const passwordHasher = createPasswordHasher(config.passwordPepper);

	const tokenService = createTokenService(
		config.jwtAccessSecret,
		config.jwtRefreshSecret,
		config.jwtVerificationSecret,
	);

	const emailService = createEmailService(
		config.emailHost,
		config.emailUser,
		config.emailPass,
	);

	// repositories
	const refreshSessionRepository = createRefreshSessionRepository(db);

	// services
	const authService = createAuthService({
		repository: {
			async findById(id) {
				return db.orm.public.User.where({ id }).select("id").first();
			},
		},
		refreshSessionRepository,
		tokenService,
	});

	// middleware
	const requireAuth = createRequireAuth(tokenService.verifyAccessToken);

	// handlers
	const authHandler = createAuthHandler(authService);

	// routers
	const authRouter = createAuthRouter(authHandler, requireAuth);

	return {
		routers: {
			authRouter,
		},
	};
}