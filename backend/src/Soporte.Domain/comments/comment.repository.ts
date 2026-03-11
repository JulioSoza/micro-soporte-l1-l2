import { CommentEntity } from "./comment.entity";

export interface CreateCommentInput {
  ticket_id: string;
  user_id: string;
  content: string;
}

export interface ICommentRepository {
  create(data: CreateCommentInput): Promise<CommentEntity>;
  findByTicketId(ticketId: string): Promise<CommentEntity[]>;
}