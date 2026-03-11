import { pool } from "../database/db";
import {
  CreateUserInput,
  IUserRepository,
} from "../../Soporte.Domain/users/user.repository";
import { UserEntity } from "../../Soporte.Domain/users/user.entity";

export class PostgresUserRepository implements IUserRepository {
  async findByEmail(email: string): Promise<UserEntity | null> {
    const query = `
      SELECT
        user_id,
        full_name,
        email,
        password_hash,
        password_salt,
        role,
        created_at,
        updated_at,
        deleted_at
      FROM users
      WHERE email = $1
        AND deleted_at IS NULL
      LIMIT 1;
    `;

    const values = [email];
    const result = await pool.query(query, values);

    return result.rows[0] || null;
  }

  async create(data: CreateUserInput): Promise<UserEntity> {
    const query = `
      INSERT INTO users (
        full_name,
        email,
        password_hash,
        password_salt,
        role
      )
      VALUES ($1, $2, $3, $4, $5)
      RETURNING
        user_id,
        full_name,
        email,
        password_hash,
        password_salt,
        role,
        created_at,
        updated_at,
        deleted_at;
    `;

    const values = [
      data.full_name,
      data.email,
      data.password_hash,
      data.password_salt,
      data.role,
    ];

    const result = await pool.query(query, values);
    return result.rows[0];
  }
}