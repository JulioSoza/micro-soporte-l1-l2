import { ICommentRepository } from "../../Soporte.Domain/comments/comment.repository";
import { CommentEntity } from "../../Soporte.Domain/comments/comment.entity";

export class ListCommentsByTicketUseCase {
  constructor(private readonly commentRepository: ICommentRepository) {}

  async execute(ticketId: string): Promise<CommentEntity[]> {
    return this.commentRepository.findByTicketId(ticketId);
  }
}