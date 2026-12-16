export interface ValidationIssue {
	path: string;
	message: string;
}

export class AppError extends Error {
	readonly status: number;

	constructor(status: number, message: string) {
		super(message);

		this.status = status;
		this.name = this.constructor.name;
	}
}

export class NotFoundError extends AppError {
	constructor(resource: string) {
		super(404, `${resource} not found.`);
	}
}

export class ConflictError extends AppError {
	constructor(resource: string) {
		super(409, `${resource} already exists.`);
	}
}

export class InvalidDataError extends AppError {
	constructor() {
		super(422, `Data is invalid.`);
	}
}

export class TooManyRequestsError extends AppError {
	constructor() {
		super(429, `Too many requests.`);
	}
}

export class UnauthorizedError extends AppError {
	constructor(message = `Unauthorized.`) {
		super(401, message);
	}
}

export class ValidationError extends AppError {
	readonly errors: ValidationIssue[];
	constructor(message: string, status: number, errors: ValidationIssue[]) {
		super(status, message);
		this.errors = errors;
	}
}
