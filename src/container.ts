import { db } from "./prisma/db.js";

export type Container = {
	db: typeof db;
};

export const createContainer = (): Container => ({
	db,
});

export const container = createContainer();

export default container;