import nodemailer from "nodemailer";

export function createEmailService(
	host: string,
	user: string,
	pass: string,
) {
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
		async sendVerificationEmail(
			to: string,
			verificationToken: string,
		) {
			const verifyUrl = `http://127.0.0.1/auth/verify-email?token=${encodeURIComponent(verificationToken)}`; //TODO: introduce frontend redirect later
	
			const info = await transporter.sendMail({
				to: to,
				subject: "Пiдтвердження email",
				text: `Для пiдтвердження пошти перейдiть по посиланню: ${verifyUrl}`,
			});
	
			return {
				test: info,
				verificationToken,
				verifyUrl,
			};
		}
	};
}
