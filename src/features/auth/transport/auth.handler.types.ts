import type { Request, Response } from "express";
import type { AuthInput } from "../application/auth.types";

export interface AuthHandlerContract {
	resendVerification: (req: Request, res: Response) => void;
	register: (
		req: Request<Record<string, string>, unknown, AuthInput>,
		res: Response,
	) => Promise<void> | void;
}
