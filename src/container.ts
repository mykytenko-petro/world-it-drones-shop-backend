import type { Config } from "./config";
import { createAuthHandler, createAuthRouter } from "./features/auth";
import { createPasswordHasher } from "./lib/password";
import { createTokenSigner } from "./lib/tokens";


export function createContainer(config: Config) {
    // lib
    const passwordHasher = createPasswordHasher(config.passwordPepper);
    const tokenSigner = createTokenSigner(
        config.jwtAccessSecret,
        config.jwtRefreshSecret,
    );

    const authHandler = createAuthHandler()
    const authRouter = createAuthRouter(authHandler)

    return {
        routers: {
            authRouter
        },
    };
}
