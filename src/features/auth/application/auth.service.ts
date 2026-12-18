import { UnauthorizedError } from "../../../shared/error";
import type { AuthRepositoryContract } from "../domain/auth.repository";
import type { SessionRepositoryContract } from "../domain/session.repository";
import type {
	AuthServiceContract,
	EmailSenderContract,
	PasswordHasherContract,
	TokenSignerContract,
} from "./auth.types";

export function createAuthService(
	authRepository: AuthRepositoryContract,
	sessionRepository: SessionRepositoryContract,
	passwordHasher: PasswordHasherContract,
	tokenSigner: TokenSignerContract,
	emailSender: EmailSenderContract,
): AuthServiceContract {
	return {
		async register(email, password, firstName) {
			const passwordHash = await passwordHasher.hashPassword(password);

			const user = await authRepository.createUser(
				email,
				passwordHash,
				firstName,
			);

			return {
				id: user.id,
			};
		},

		async login(email, password) {
			const user = await authRepository.getUserByEmail(email);

			if (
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

		async resendEmail(to) {
			throw new Error("Function not implemented.");
		},
	};
}
