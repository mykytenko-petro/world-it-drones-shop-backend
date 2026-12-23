import type { EmailSenderContract, EmailServiceContract } from "./email.types";

export function createEmailService(
	emailSender: EmailSenderContract,
): EmailServiceContract {
	return {
		async sendVerificationEmail(to, verificationToken) {
			//TODO: introduce frontend redirect later

			await emailSender.sendEmail(
				to,
				"Пiдтвердження email",
				verificationToken,
			);
		},
	};
}
