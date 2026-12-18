import nodemailer from "nodemailer";
import type { EmailSenderContract } from "../features/auth/application/auth.types";

export function createEmailSender(
	host: string,
	user: string,
	pass: string,
): EmailSenderContract {
	const transporter = nodemailer.createTransport({
		host: host,
		port: 587,
		secure: false,
		auth: {
			user: user,
			pass: pass,
		},
	});

	return {
		async sendVerificationEmail(to, verificationToken) {
			const verifyUrl = `http://127.0.0.1/auth/verify-email?token=${encodeURIComponent(verificationToken)}`; //TODO: introduce frontend redirect later

			await transporter.sendMail({
				to: to,
				subject: "Пiдтвердження email",
				text: `Для пiдтвердження пошти перейдiть по посиланню: ${verifyUrl}`,
			});
		},
	};
}
