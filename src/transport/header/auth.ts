import type { AuthHeaderContract, AuthServiceContract,} from "../../features/auth/application/auth.types";

export function createAuthHeader(service: AuthServiceContract): AuthHeaderContract {
    return {
        async register(req, res) {
            const { email, password } = req.body;

            const result = await service.register({ email, password });
            res.status(201).json(result);
        },
    };
}