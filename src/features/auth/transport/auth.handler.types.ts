import type { Request, Response } from "express";
import type { ErrorResponse, ValidationErrorResponse } from "../../../shared/dto";
import type {
	AuthIdResponseDto,
	LoginRequestDto,
	MeResponseDto,
	RegisterRequestDto,
	ResendVerificationRequestDto,
	VerifyEmailRequestDto,
} from "./auth.dto";

export interface AuthHandlerContract {
	register: (
		req: Request<unknown, unknown, RegisterRequestDto>,
		res: Response<ValidationErrorResponse | ErrorResponse>,
	) => Promise<void>;
	login: (
		req: Request<unknown, unknown, LoginRequestDto>,
		res: Response<
			AuthIdResponseDto | ValidationErrorResponse | ErrorResponse
		>,
	) => Promise<void>;
	refresh: (req: Request, res: Response<ErrorResponse>) => Promise<void>;
	me: (
		_req: Request,
		res: Response<MeResponseDto | ErrorResponse>,
	) => Promise<void>;
	logout: (req: Request, res: Response) => Promise<void>;
	verifyEmail: (
		req: Request<unknown, unknown, VerifyEmailRequestDto>,
		res: Response<
			AuthIdResponseDto | ValidationErrorResponse | ErrorResponse
		>,
	) => Promise<void>;
	resendVerification: (
		req: Request<unknown, unknown, ResendVerificationRequestDto>,
		res: Response<ValidationErrorResponse | ErrorResponse>,
	) => Promise<void>;
}
