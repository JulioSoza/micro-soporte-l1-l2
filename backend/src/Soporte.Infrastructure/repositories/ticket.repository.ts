import { pool } from "../database/db";
import {
  CreateTicketInput,
  ITicketRepository,
} from "../../Soporte.Domain/tickets/ticket.repository";
import {
  TicketEntity,
  TicketStatus,
} from "../../Soporte.Domain/tickets/ticket.entity";

export class PostgresTicketRepository implements ITicketRepository {
  async create(data: CreateTicketInput): Promise<TicketEntity> {
    const query = `
      INSERT INTO tickets (
        product_id,
        assigned_user_id,
        subject,
        description,
        type,
        impact,
        status,
        current_level
      )
      VALUES ($1, $2, $3, $4, $5, $6, 'OPEN', 1)
      RETURNING
        ticket_id,
        product_id,
        assigned_user_id,
        subject,
        description,
        type,
        impact,
        status,
        current_level,
        created_at,
        updated_at,
        deleted_at;
    `;

    const values = [
      data.product_id,
      data.assigned_user_id,
      data.subject,
      data.description || null,
      data.type,
      data.impact,
    ];

    const result = await pool.query(query, values);
    return result.rows[0];
  }

  async findAllForL1(): Promise<TicketEntity[]> {
    const query = `
      SELECT
        ticket_id,
        product_id,
        assigned_user_id,
        subject,
        description,
        type,
        impact,
        status,
        current_level,
        created_at,
        updated_at,
        deleted_at
      FROM tickets
      WHERE deleted_at IS NULL
      ORDER BY created_at DESC;
    `;

    const result = await pool.query(query);
    return result.rows;
  }

  async findAllForL2(): Promise<TicketEntity[]> {
    const query = `
      SELECT
        ticket_id,
        product_id,
        assigned_user_id,
        subject,
        description,
        type,
        impact,
        status,
        current_level,
        created_at,
        updated_at,
        deleted_at
      FROM tickets
      WHERE deleted_at IS NULL
        AND current_level = 2
      ORDER BY created_at DESC;
    `;

    const result = await pool.query(query);
    return result.rows;
  }

  async findById(ticketId: string): Promise<TicketEntity | null> {
    const query = `
      SELECT
        ticket_id,
        product_id,
        assigned_user_id,
        subject,
        description,
        type,
        impact,
        status,
        current_level,
        created_at,
        updated_at,
        deleted_at
      FROM tickets
      WHERE ticket_id = $1
        AND deleted_at IS NULL
      LIMIT 1;
    `;

    const values = [ticketId];
    const result = await pool.query(query, values);

    return result.rows[0] || null;
  }

  async escalateToL2(ticketId: string): Promise<TicketEntity> {
    const query = `
      UPDATE tickets
      SET current_level = 2,
          updated_at = NOW()
      WHERE ticket_id = $1
        AND deleted_at IS NULL
      RETURNING
        ticket_id,
        product_id,
        assigned_user_id,
        subject,
        description,
        type,
        impact,
        status,
        current_level,
        created_at,
        updated_at,
        deleted_at;
    `;

    const values = [ticketId];
    const result = await pool.query(query, values);

    return result.rows[0];
  }

  async updateStatus(
    ticketId: string,
    status: TicketStatus
  ): Promise<TicketEntity> {
    const query = `
      UPDATE tickets
      SET status = $2,
          updated_at = NOW()
      WHERE ticket_id = $1
        AND deleted_at IS NULL
      RETURNING
        ticket_id,
        product_id,
        assigned_user_id,
        subject,
        description,
        type,
        impact,
        status,
        current_level,
        created_at,
        updated_at,
        deleted_at;
    `;

    const values = [ticketId, status];
    const result = await pool.query(query, values);

    return result.rows[0];
  }
}