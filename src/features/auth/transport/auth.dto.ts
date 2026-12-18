import type z from "zod";
import type {
	loginBodySchema,
	registerBodySchema,
	resendVerificationBodySchema,
	verifyEmailBodySchema,
} from "./auth.schema";

export type RegisterRequestDto = z.infer<typeof registerBodySchema>;
export type LoginRequestDto = z.infer<typeof loginBodySchema>;
export type VerifyEmailRequestDto = z.infer<typeof verifyEmailBodySchema>;
export type ResendVerificationRequestDto = z.infer<
	typeof resendVerificationBodySchema
>;

export interface AuthIdResponseDto {
	id: number;
}

export interface MeResponseDto {
	id: number;
	email: string;
}
