import { UnauthorizedError } from "../../../shared/error";
import type {
	AuthServiceDependencies,
	AuthServiceContract,
} from "./auth.types";

export function createAuthService(
	dependencies: AuthServiceDependencies,
): Pick<AuthServiceContract, "refresh"> {
	const { repository, refreshSessionRepository, tokenService } =
		dependencies;

	return {
		async refresh(refreshToken) {
			let userId: number;

			try {
				userId = tokenService.verifyRefreshToken(refreshToken);
			} catch {
				throw new UnauthorizedError();
			}

			const oldHash = tokenService.hash(refreshToken);

			const session = await refreshSessionRepository.findByTokenHash(oldHash);

			if (!session) {
				throw new UnauthorizedError();
			}

			if (userId !== session.userId || session.expiresAt <= new Date()) {
				throw new UnauthorizedError();
			}

			const user = await repository.findById(userId);

			if (!user) {
				throw new UnauthorizedError();
			}

			const newRefreshToken = tokenService.signRefreshToken(user.id);

			const isChanged = await refreshSessionRepository.update(
				oldHash,
				tokenService.hash(newRefreshToken),
				new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
			);

			if (!isChanged) {
				throw new UnauthorizedError();
			}

			return {
				accessToken: tokenService.signAccessToken(user.id),
				refreshToken: newRefreshToken,
			};
		},
	};
}