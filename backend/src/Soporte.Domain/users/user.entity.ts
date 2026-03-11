export type UserRole = "L1" | "L2";

export interface UserEntity {
  user_id: string;
  full_name: string;
  email: string;
  password_hash: string;
  password_salt: string;
  role: UserRole;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}