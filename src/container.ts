import type { Config } from "./config";
import { createAuthHandler, createAuthRouter } from "./features/auth";
import { createEmailService } from "./lib/email";
import { createPasswordHasher } from "./lib/password";
import { createTokenService } from "./lib/tokens";

export function createContainer(config: Config) {
    // lib
    const passwordHasher = createPasswordHasher(config.passwordPepper);
    const tokenService = createTokenService(
        config.jwtAccessSecret,
        config.jwtRefreshSecret,
        config.jwtVerificationSecret
    );
    const emailService = createEmailService(
		config.emailHost,
		config.emailUser,
		config.emailPass
	)

	// handlers
	const authHandler = createAuthHandler();
	
	// routers
	const authRouter = createAuthRouter(authHandler);

	return {
		routers: {
			authRouter,
		},
	};
}
