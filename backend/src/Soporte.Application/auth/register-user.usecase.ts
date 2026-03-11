import { IUserRepository } from "../../Soporte.Domain/users/user.repository";
import { UserEntity, UserRole } from "../../Soporte.Domain/users/user.entity";
import {
  generateSalt,
  hashPassword,
} from "../../Soporte.Infrastructure/security/password.service";

export interface RegisterUserInput {
  full_name: string;
  email: string;
  password: string;
  role: UserRole;
}

export class RegisterUserUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(input: RegisterUserInput): Promise<UserEntity> {
    const normalizedEmail = input.email.trim().toLowerCase();
    const normalizedName = input.full_name.trim();

    const existingUser = await this.userRepository.findByEmail(normalizedEmail);

    if (existingUser) {
      throw new Error("A user with this email already exists");
    }

    const salt = generateSalt();
    const passwordHash = hashPassword(input.password, salt);

    const createdUser = await this.userRepository.create({
      full_name: normalizedName,
      email: normalizedEmail,
      password_hash: passwordHash,
      password_salt: salt,
      role: input.role,
    });

    return createdUser;
  }
}