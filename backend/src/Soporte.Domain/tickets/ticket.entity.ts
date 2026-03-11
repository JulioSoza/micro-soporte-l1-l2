export type TicketType = "INCIDENT" | "REQUEST";
export type TicketImpact = "LOW" | "MEDIUM" | "HIGH";
export type TicketStatus = "OPEN" | "IN_PROGRESS" | "CLOSED";

export interface TicketEntity {
  ticket_id: string;
  product_id: string;
  assigned_user_id: string;
  subject: string;
  description: string | null;
  type: TicketType;
  impact: TicketImpact;
  status: TicketStatus;
  current_level: number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}