import {
  TicketEntity,
  TicketImpact,
  TicketStatus,
  TicketType,
} from "./ticket.entity";

export interface CreateTicketInput {
  product_id: string;
  assigned_user_id: string;
  subject: string;
  description?: string;
  type: TicketType;
  impact: TicketImpact;
}

export interface ITicketRepository {
  create(data: CreateTicketInput): Promise<TicketEntity>;
  findAllForL1(): Promise<TicketEntity[]>;
  findAllForL2(): Promise<TicketEntity[]>;
  findById(ticketId: string): Promise<TicketEntity | null>;
  escalateToL2(ticketId: string): Promise<TicketEntity>;
  updateStatus(ticketId: string, status: TicketStatus): Promise<TicketEntity>;
}