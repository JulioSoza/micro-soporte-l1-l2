import { IUserRepository } from "../../Soporte.Domain/users/user.repository";
import { verifyPassword } from "../../Soporte.Infrastructure/security/password.service";
import { generateAccessToken } from "../../Soporte.Infrastructure/security/jwt.service";

export interface LoginUserInput {
  email: string;
  password: string;
}

export class LoginUserUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(input: LoginUserInput) {
    const normalizedEmail = input.email.trim().toLowerCase();

    const user = await this.userRepository.findByEmail(normalizedEmail);

    if (!user) {
      throw new Error("Invalid credentials");
    }

    const isValidPassword = verifyPassword(
      input.password,
      user.password_salt,
      user.password_hash
    );

    if (!isValidPassword) {
      throw new Error("Invalid credentials");
    }

    const accessToken = generateAccessToken(user);

    return {
      accessToken,
      user: {
        user_id: user.user_id,
        full_name: user.full_name,
        email: user.email,
        role: user.role,
      },
    };
  }
}