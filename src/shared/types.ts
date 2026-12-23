export type Database = typeof import("../prisma/db").db;
export type RequestWithUser = import("express").Request & { user?: any };
