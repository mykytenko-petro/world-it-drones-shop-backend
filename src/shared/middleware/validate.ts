import type { RequestHandler } from "express";
import type { ZodError, ZodType } from "zod";
import type { ValidationIssue } from "../dto";
import { ValidationError } from "../error";

interface RequestSchemas {
    params?: ZodType;
    body?: ZodType;
    query?: ZodType;
}

function toIssues(error: ZodError): ValidationIssue[] {
    return error.issues.map((issue) => ({
        path: issue.path.map(String).join("."),
        message: issue.message,
    }));
}

export function validate<
    P = unknown,
    ResBody = unknown,
    ReqBody = unknown,
    ReqQuery = unknown,
>(schemas: RequestSchemas): RequestHandler<P, ResBody, ReqBody, ReqQuery> {
    return (req, _, next) => {
        if (schemas.params) {
            const result = schemas.params.safeParse(req.params);

            if (!result.success) {
                next(
                    new ValidationError(
                        "Invalid route parameters",
                        400,
                        toIssues(result.error),
                    ),
                );
                return;
            }

            req.params = result.data as typeof req.params;
        }

        if (schemas.query) {
            const result = schemas.query.safeParse(req.query);

            if (!result.success) {
                next(
                    new ValidationError(
                        "Invalid query parameters",
                        400,
                        toIssues(result.error),
                    ),
                );
                return;
            }

            Object.defineProperty(req, "query", {
                value: result.data,
                writable: true,
                configurable: true,
                enumerable: true,
            });
        }

        if (schemas.body) {
            const result = schemas.body.safeParse(req.body);

            if (!result.success) {
                next(
                    new ValidationError(
                        "Invalid request body",
                        422,
                        toIssues(result.error),
                    ),
                );
                return;
            }

            req.body = result.data as ReqBody;
        }

        next();
    };
}
