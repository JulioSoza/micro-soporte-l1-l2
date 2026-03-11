import { ITicketRepository } from "../../Soporte.Domain/tickets/ticket.repository";
import { TicketEntity } from "../../Soporte.Domain/tickets/ticket.entity";

export class ListTicketsUseCase {
  constructor(private readonly ticketRepository: ITicketRepository) {}

  async execute(role: "L1" | "L2"): Promise<TicketEntity[]> {
    if (role === "L2") {
      return this.ticketRepository.findAllForL2();
    }

    return this.ticketRepository.findAllForL1();
  }
}