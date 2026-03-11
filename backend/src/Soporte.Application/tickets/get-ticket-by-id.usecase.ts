import { ITicketRepository } from "../../Soporte.Domain/tickets/ticket.repository";
import { TicketEntity } from "../../Soporte.Domain/tickets/ticket.entity";

export class GetTicketByIdUseCase {
  constructor(private readonly ticketRepository: ITicketRepository) {}

  async execute(ticketId: string): Promise<TicketEntity | null> {
    return this.ticketRepository.findById(ticketId);
  }
}