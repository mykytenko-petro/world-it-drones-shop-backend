import type { Request, Response } from "express";

export interface AuthHandlerContract {
    resendVerification: (req: Request, res: Response) => void;
}