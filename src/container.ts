import type { Config } from "./config";
import { createPasswordHasher } from "./lib/password";
import { createTokenSigner } from "./lib/tokens";


export function createContainer(config: Config) {
    // lib
    const passwordHasher = createPasswordHasher(config.passwordPepper);
    const tokenSigner = createTokenSigner(
        config.jwtAccessSecret,
        config.jwtRefreshSecret,
    );

    return {
        routers: {

        },
    };
}
