export interface EmailServiceContract {
	sendVerificationEmail: (to: string, verificationToken: string) => Promise<void>;
}

export interface EmailSenderContract {
	sendEmail: (
		to: string,
		subject: string,
		text: string
	) => Promise<void>;
}
