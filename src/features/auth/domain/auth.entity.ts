export interface UserEntity {
	id: number;
	firstName: string;
	lastName: string;
	patronymic: string | null;
	email: string;
	passwordHash: string;
	birthDate: Date | null;
	phone: string | null;
}
