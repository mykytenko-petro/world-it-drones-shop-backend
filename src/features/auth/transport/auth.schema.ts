import z from "zod";

export const registerBodySchema = z.object({
	email: z.email(),
	password: z.string().min(8).max(128),
	firstName: z.string().trim().min(1).max(100),
});

export const loginBodySchema = z.object({
	email: z.email(),
	password: z.string().min(1),
});

export const verifyEmailBodySchema = z.object({
	token: z.string().min(1),
});

export const resendVerificationBodySchema = z.object({
	email: z.email(),
});
