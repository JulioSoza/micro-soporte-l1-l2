import { ITicketRepository } from "../../Soporte.Domain/tickets/ticket.repository";
import { TicketEntity } from "../../Soporte.Domain/tickets/ticket.entity";

export interface EscalateTicketUseCaseInput {
  requester_role: "L1" | "L2";
  ticket_id: string;
}

export class EscalateTicketUseCase {
  constructor(private readonly ticketRepository: ITicketRepository) {}

  async execute(input: EscalateTicketUseCaseInput): Promise<TicketEntity> {
    if (input.requester_role !== "L1") {
      throw new Error("Only L1 users can escalate tickets");
    }

    const ticket = await this.ticketRepository.findById(input.ticket_id);

    if (!ticket) {
      throw new Error("Ticket not found");
    }

    if (ticket.current_level === 2) {
      throw new Error("Ticket is already escalated to L2");
    }

    return this.ticketRepository.escalateToL2(input.ticket_id);
  }
}