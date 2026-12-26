export interface EmailServiceContract {
	sendVerificationEmail: (to: string, verificationToken: string) => Promise<void>;
}

export interface EmailSenderContract {
	sendEmail: (params: {
		to: string,
		subject: string,
		text?: string,
		html?: string
	}) => Promise<void>;
}
