import nodemailer from "nodemailer";
import type { EmailSenderContract } from "../shared/services/email.types";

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
		async sendEmail(to, subject, text) {
			await transporter.sendMail({
				to,
				subject,
				text,
			});
		},
	};
}
