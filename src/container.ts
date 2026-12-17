import type { Config } from "./config";
import { ConflictError } from "./shared/error";
import { createPasswordHasher } from "./lib/password";
import { createTokenSigner } from "./lib/tokens";
import { createAuthHeader } from "./transport/header/auth";
import { createAuthRouter } from "./transport/router/auth";
import type { AuthInput } from "./features/auth/application/auth.types";
import type { UserREpository } from "./features/auth/domain/repository";

export function createContainer(config: Config) {
    const passwordHasher = createPasswordHasher(config.passwordPepper);
    const tokenSigner = createTokenSigner(
        config.jwtAccessSecret,
        config.jwtRefreshSecret,
        config.jwtRegisterSecret,
    );

    const authService = {
        async register(input: AuthInput) {
            await passwordHasher.hash(input.password);
            return {
                token: tokenSigner.signRegisterToken(input.email),
            };
        },
    };

    const authHeader = createAuthHeader(authService);
    const authRouter = createAuthRouter(authHeader);

    return {
        routers: {
            authRouter,
        },
    };
}