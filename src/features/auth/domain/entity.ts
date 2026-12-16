export interface User {
    id:number;
    firstName:string;
    lastName: string;
    patronymic: string | null;
    email: string;
    passwordHash: string;
    birthDate: Date | null;
    phone: string | null;
}

export type PublicUser = Omit<User, "passwordHash">;

export interface Session {
    id: number;
    tokenHash: string;
    userId: number;
    createdAt: Date;
    expiresAt: Date;
}