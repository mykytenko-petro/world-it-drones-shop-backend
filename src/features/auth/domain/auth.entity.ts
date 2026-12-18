export interface UserEntity {
	id: number;
	
	email: string;
	firstName: string;
	passwordHash: string;

	lastName: string | null;
	patronymic: string | null;
	birthDate: Date | null;
	phone: string | null;
}
