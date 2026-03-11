import { ITicketRepository } from "../../Soporte.Domain/tickets/ticket.repository";
import {
  TicketEntity,
  TicketImpact,
  TicketType,
} from "../../Soporte.Domain/tickets/ticket.entity";

export interface CreateTicketUseCaseInput {
  requester_role: "L1" | "L2";
  product_id: string;
  assigned_user_id: string;
  subject: string;
  description?: string;
  type: TicketType;
  impact: TicketImpact;
}

export class CreateTicketUseCase {
  constructor(private readonly ticketRepository: ITicketRepository) {}

  async execute(input: CreateTicketUseCaseInput): Promise<TicketEntity> {
    if (input.requester_role !== "L1") {
      throw new Error("Only L1 users can create tickets");
    }

    const normalizedSubject = input.subject.trim();
    const normalizedDescription = input.description?.trim() || "";

    if (!normalizedSubject) {
      throw new Error("Subject is required");
    }

    const createdTicket = await this.ticketRepository.create({
      product_id: input.product_id,
      assigned_user_id: input.assigned_user_id,
      subject: normalizedSubject,
      description: normalizedDescription,
      type: input.type,
      impact: input.impact,
    });

    return createdTicket;
  }
}