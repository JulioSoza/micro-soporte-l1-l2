import { ITicketRepository } from "../../Soporte.Domain/tickets/ticket.repository";
import {
  TicketEntity,
  TicketStatus,
} from "../../Soporte.Domain/tickets/ticket.entity";

export interface UpdateTicketStatusUseCaseInput {
  requester_role: "L1" | "L2";
  ticket_id: string;
  status: TicketStatus;
}

export class UpdateTicketStatusUseCase {
  constructor(private readonly ticketRepository: ITicketRepository) {}

  async execute(
    input: UpdateTicketStatusUseCaseInput
  ): Promise<TicketEntity> {
    const ticket = await this.ticketRepository.findById(input.ticket_id);

    if (!ticket) {
      throw new Error("Ticket not found");
    }

    if (input.requester_role === "L2" && ticket.current_level !== 2) {
      throw new Error("L2 users can only update level 2 tickets");
    }

    return this.ticketRepository.updateStatus(input.ticket_id, input.status);
  }
}