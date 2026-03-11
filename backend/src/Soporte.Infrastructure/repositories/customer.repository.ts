import { pool } from "../database/db";

export async function getAllCustomers() {
  const query = `
    SELECT
      nit,
      company_name,
      contact_email,
      created_at,
      updated_at,
      deleted_at
    FROM customers
    WHERE deleted_at IS NULL
    ORDER BY company_name ASC;
  `;

  const result = await pool.query(query);
  return result.rows;
}