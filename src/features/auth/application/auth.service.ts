import {
	ConflictError,
	NotFoundError,
	TooManyRequestsError,
	UnauthorizedError,
} from "../../../shared/error";
import type { EmailServiceContract } from "../../../shared/services/email.types";
import type { AuthRepositoryContract } from "../domain/auth.repository";
import type { PendingRegistrationRepositoryContract } from "../domain/pending-registration.repository";
import type { SessionRepositoryContract } from "../domain/session.repository";
import type {
	AuthServiceContract,
	PasswordHasherContract,
	TokenSignerContract,
} from "./auth.types";

export function createAuthService(
	emailService: EmailServiceContract,
	authRepository: AuthRepositoryContract,
	sessionRepository: SessionRepositoryContract,
	pendingRegistrationRepository: PendingRegistrationRepositoryContract,
	passwordHasher: PasswordHasherContract,
	tokenSigner: TokenSignerContract,
): AuthServiceContract {
	const RESEND_COOLDOWN_MS = 60 * 1000;
	const PENDING_REGISTRATION_TTL_SECONDS = 30 * 60;

	return {
		async register(email, password, firstName) {
			const existingUser = await authRepository.getUserByEmail(email);

			if (existingUser) {
				throw new ConflictError(`User with email: ${email}`);
			}

			const existingPending =
				await pendingRegistrationRepository.findPendingRegistrationByEmail(
					email,
				);

			if (
				existingPending &&
				Date.now() - existingPending.lastSentAt < RESEND_COOLDOWN_MS
			) {
				throw new TooManyRequestsError();
			}

			const passwordHash = await passwordHasher.hashPassword(password);

			await emailService.sendVerificationEmail(
				email,
				tokenSigner.signVerificationToken(email),
			);

			await pendingRegistrationRepository.createPendingRegistration(
				email,
				passwordHash,
				firstName,
				Date.now(),
				PENDING_REGISTRATION_TTL_SECONDS,
			);
		},

		async login(email, password) {
			const user = await authRepository.getUserByEmail(email);

			if (
				!user ||
				!(await passwordHasher.verifyPassword(
					user.passwordHash,
					password,
				))
			) {
				throw new UnauthorizedError();
			}

			const refreshToken = tokenSigner.signRefreshToken(user.id);

			await sessionRepository.createSession(
				tokenSigner.hash(refreshToken),
				user.id,
				new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
			);

			return {
				id: user.id,
				accessToken: tokenSigner.signAccessToken(user.id),
				refreshToken: refreshToken,
			};
		},

		async refresh(refreshToken) {
			const userId = tokenSigner.verifyRefreshToken(refreshToken);
			const user = await authRepository.getUserById(userId);

			const newRefreshToken = tokenSigner.signRefreshToken(user.id);

			await sessionRepository.updateSession(
				tokenSigner.hash(refreshToken),
				tokenSigner.hash(newRefreshToken),
				new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
			);

			return {
				accessToken: tokenSigner.signAccessToken(user.id),
				refreshToken: newRefreshToken,
			};
		},

		async me(id) {
			const user = await authRepository.getUserById(id);

			return {
				id: user.id,
				email: user.email,
			};
		},

		async logout(refreshToken) {
			await sessionRepository.deleteByTokenHash(
				tokenSigner.hash(refreshToken),
			);
		},

		async verifyEmail(token: string) {
			const email = tokenSigner.verifyVerificationToken(token);
			const userData =
				await pendingRegistrationRepository.findPendingRegistrationByEmail(
					email,
				);

			if (!userData) {
				throw new NotFoundError(
					"Pending registration not found or expired",
				);
			}

			const user = await authRepository.createUser(
				userData.email,
				userData.passwordHash,
				userData.firstName,
			);

			await pendingRegistrationRepository.deletePendingRegistrationByEmail(
				email,
			);

			return {
				id: user.id,
			};
		},

		async resendVerification(email) {
			const existingPending =
				await pendingRegistrationRepository.findPendingRegistrationByEmail(
					email,
				);

			if (!existingPending) {
				throw new NotFoundError(
					"Pending registration not found or expired",
				);
			}

			if (Date.now() - existingPending.lastSentAt < RESEND_COOLDOWN_MS) {
				throw new TooManyRequestsError();
			}

			await emailService.sendVerificationEmail(
				email,
				tokenSigner.signVerificationToken(email),
			);

			await pendingRegistrationRepository.createPendingRegistration(
				email,
				existingPending.passwordHash,
				existingPending.firstName,
				Date.now(),
				PENDING_REGISTRATION_TTL_SECONDS,
			);
		},
	};
}
