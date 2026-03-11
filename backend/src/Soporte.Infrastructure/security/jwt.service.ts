import jwt from "jsonwebtoken";
import { UserEntity } from "../../Soporte.Domain/users/user.entity";

export interface JwtPayload {
  user_id: string;
  email: string;
  role: "L1" | "L2";
}

export function generateAccessToken(user: UserEntity): string {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not configured");
  }

  const payload: JwtPayload = {
    user_id: user.user_id,
    email: user.email,
    role: user.role,
  };

  return jwt.sign(payload, secret, { expiresIn: "1h" });
}