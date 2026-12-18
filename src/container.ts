import type { Config } from "./config";
import {
	createAuthHandler,
	createAuthRouter,
	createRequireAuth,
} from "./features/auth";
import { createAuthService } from "./features/auth/application/auth.service";
import { createAuthRepository } from "./features/auth/data/auth.repository";
import { createPendingRegistrationRepository } from "./features/auth/data/pending-registration.repository";
import { createSessionRepository } from "./features/auth/data/session.repository";
import { createEmailSender } from "./lib/email";
import { createPasswordHasher } from "./lib/password";
import { createTokenSigner } from "./lib/tokens";
import { createEmailService } from "./shared/services/email.service";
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
	const authRepository = createAuthRepository(db);
	const sessionRepository = createSessionRepository(db);
	const pendingRegistrationRepository = createPendingRegistrationRepository();

	// services
	const emailService = createEmailService(emailSender);
	const authService = createAuthService(
		emailService,
		authRepository,
		sessionRepository,
		pendingRegistrationRepository,
		passwordHasher,
		tokenSigner,
	);

	// middleware
	const requireAuth = createRequireAuth(tokenSigner.verifyAccessToken);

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
