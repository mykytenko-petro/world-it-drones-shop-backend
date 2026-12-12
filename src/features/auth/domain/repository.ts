import type { User, Session } from "./entity";

export interface UserREpository {
    findById(id: number): Promise<User | null>;
    findByEmail(email: string): Promise<User | null>;
    create(user: Omit<User, "id">): Promise<User>;
}

export interface SessionRepository {
    findByTokenHash(tokenHash: string): Promise<Session | null>;
    create(session: Omit<Session, "id" | "createdAt">): Promise<Session>;
    deleteByTokenHash(tokenHash: string): Promise<void>;
    deleteByUserId(userId: number): Promise<void>;
}