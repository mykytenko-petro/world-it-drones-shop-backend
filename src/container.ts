import type { Config } from "./config";
import { createPasswordHasher } from "./lib/password";
import { createTokenService } from "./lib/tokens";
import { createAuthRouter } from "./transport/router/auth";
import type { AuthInput } from "./features/auth/application/auth.types";
import { createAuthHandler } from "./features/auth";


export function createContainer(config: Config) {
	const passwordHasher = createPasswordHasher(config.passwordPepper);
	const tokenService = createTokenService(
		config.jwtAccessSecret,
		config.jwtRefreshSecret,
		config.jwtRegisterSecret,
	);

	const authService = {
		async register(input: AuthInput) {
			await passwordHasher.hash(input.password);
			return {
				token: tokenService.signRegisterToken(input.email),
			};
		},
	};
	// headler
	const authHeader = createAuthHandler(authService);
	// router
	const authRouter = createAuthRouter(authHeader);

	return {
		routers: {
			authRouter,
		},
	};
}
