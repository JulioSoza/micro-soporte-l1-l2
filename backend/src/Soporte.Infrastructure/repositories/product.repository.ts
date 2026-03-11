import { pool } from "../database/db";

export async function getProductsByCustomerNit(nit: string) {
  const query = `
    SELECT
      product_id,
      nit_customer,
      product_name,
      description,
      created_at,
      updated_at,
      deleted_at
    FROM products
    WHERE nit_customer = $1
      AND deleted_at IS NULL
    ORDER BY product_name ASC;
  `;

  const values = [nit];

  const result = await pool.query(query, values);
  return result.rows;
}