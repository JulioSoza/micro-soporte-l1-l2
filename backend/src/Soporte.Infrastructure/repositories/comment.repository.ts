import { pool } from "../database/db";
import {
  CreateCommentInput,
  ICommentRepository,
} from "../../Soporte.Domain/comments/comment.repository";
import { CommentEntity } from "../../Soporte.Domain/comments/comment.entity";

export class PostgresCommentRepository implements ICommentRepository {
  async create(data: CreateCommentInput): Promise<CommentEntity> {
    const query = `
      INSERT INTO comments (
        ticket_id,
        user_id,
        content
      )
      VALUES ($1, $2, $3)
      RETURNING
        comment_id,
        ticket_id,
        user_id,
        content,
        created_at,
        updated_at,
        deleted_at;
    `;

    const values = [data.ticket_id, data.user_id, data.content];
    const result = await pool.query(query, values);

    return result.rows[0];
  }

  async findByTicketId(ticketId: string): Promise<CommentEntity[]> {
    const query = `
      SELECT
        c.comment_id,
        c.ticket_id,
        c.user_id,
        c.content,
        c.created_at,
        c.updated_at,
        c.deleted_at,
        u.full_name AS user_full_name
      FROM comments c
      INNER JOIN users u
        ON u.user_id = c.user_id
      WHERE c.ticket_id = $1
        AND c.deleted_at IS NULL
      ORDER BY c.created_at ASC;
    `;

    const values = [ticketId];
    const result = await pool.query(query, values);

    return result.rows;
  }
}