import { Router } from "express";
import type { AuthHeaderContract } from "../../features/auth/application/auth.types";

export function createAuthRouter(header: AuthHeaderContract) {
    const router = Router();

    router.post("/register", header.register);

    return router;
}