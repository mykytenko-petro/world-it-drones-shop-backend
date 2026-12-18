import type { Config } from "./config";
import { createAuthHandler, createAuthRouter } from "./features/auth";
import { createAuthService } from "./features/auth/application/auth.service";
import { createAuthRespository } from "./features/auth/data/auth.repository";
import { createSessionRepository } from "./features/auth/data/session.repository";
import { createEmailSender } from "./lib/email";
import { createPasswordHasher } from "./lib/password";
import { createTokenSigner } from "./lib/tokens";
import type { Database } from "./shared/types";

export function createContainer(config: Config, db: Database) {
    // lib
    const passwordHasher = createPasswordHasher(config.passwordPepper);
    const tokenSigner = createTokenSigner(
        config.jwtAccessSecret,
        config.jwtRefreshSecret,
        config.jwtVerificationSecret
    );
    const emailSender = createEmailSender(
		config.emailHost,
		config.emailUser,
		config.emailPass
	)

	// repositories
	const authRepository = createAuthRespository(db)
	const sessionRepository = createSessionRepository(db)

	// services
	const authService = createAuthService(
		authRepository,
		sessionRepository,
		passwordHasher,
		tokenSigner,
		emailSender
	)

	// handlers
	const authHandler = createAuthHandler(authService);
	
	// routers
	const authRouter = createAuthRouter(authHandler);

	return {
		routers: {
			authRouter,
		},
	};
}
