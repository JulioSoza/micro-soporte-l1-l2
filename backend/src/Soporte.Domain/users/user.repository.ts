import { UserEntity, UserRole } from "./user.entity";

export interface CreateUserInput {
  full_name: string;
  email: string;
  password_hash: string;
  password_salt: string;
  role: UserRole;
}

export interface IUserRepository {
  findByEmail(email: string): Promise<UserEntity | null>;
  create(data: CreateUserInput): Promise<UserEntity>;
}