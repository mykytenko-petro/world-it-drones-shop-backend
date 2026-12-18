import { ConflictError, NotFoundError } from "../../../shared/error";
import type { Database } from "../../../shared/types";
import type { AuthRepositoryContract } from "../domain/auth.repository";

export function createAuthRespository(db: Database): AuthRepositoryContract {
	return {
		async createUser(email, passwordHash, firstName) {
			try {
				return await db.orm.public.User.create({
					email,
					passwordHash,
					firstName,
				});
			} catch (error) {
				if (
					error instanceof Error &&
					"sqlState" in error &&
					error.sqlState === "23505"
				) {
					throw new ConflictError(`Email ${email} is already used!`);
				}

				throw error;
			}
		},
		async getUserByEmail(email) {
			const result = await db.orm.public.User.where({ email }).first();

			if (!result) {
				throw new NotFoundError(`User with email ${email} not found`);
			}

			return result;
		},
		async getUserById(id) {
			const result = await db.orm.public.User.where({ id }).first();

			if (!result) {
				throw new NotFoundError(`User with id ${id} not found`);
			}

			return result;
		},
	};
}
