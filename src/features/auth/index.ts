import { Router, type Request, type Response } from "express";
import { createVerifyEmailUseCase, type VerifyEmailDeps } from "./application/verify-email";

export function createAuthRouter(deps: VerifyEmailDeps) {
	const router = Router();
	const verifyEmail = createVerifyEmailUseCase(deps);

	router.get("/verify-email", async (req: Request, res: Response) => {
		try {
			const token = req.query.token;

			if (typeof token !== "string" || !token) {
				return res.status(400).json({ message: "Токен підтвердження відсутній" });
			}

			const { user, accessToken, refreshToken } = await verifyEmail(token);

			res.cookie("refreshToken", refreshToken, {
				httpOnly: true,
				sameSite: "lax",
				maxAge: 30 * 24 * 60 * 60 * 1000,
			});

			return res.status(201).json({
				message: "Email успішно підтверджено",
				user,
				accessToken,
			});
		} catch (error) {
			if (error instanceof Error && error.message === "EMAIL_ALREADY_VERIFIED") {
				return res.status(409).json({ message: "Користувач з таким email вже існує" });
			}

			return res.status(400).json({ message: "Недійсний або прострочений токен" });
		}
	});

	return router;
}
