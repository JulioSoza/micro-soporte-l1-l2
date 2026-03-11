import { ICommentRepository } from "../../Soporte.Domain/comments/comment.repository";
import { CommentEntity } from "../../Soporte.Domain/comments/comment.entity";

export interface CreateCommentUseCaseInput {
  ticket_id: string;
  user_id: string;
  content: string;
}

export class CreateCommentUseCase {
  constructor(private readonly commentRepository: ICommentRepository) {}

  async execute(input: CreateCommentUseCaseInput): Promise<CommentEntity> {
    const normalizedContent = input.content.trim();

    if (!normalizedContent) {
      throw new Error("Comment content is required");
    }

    return this.commentRepository.create({
      ticket_id: input.ticket_id,
      user_id: input.user_id,
      content: normalizedContent,
    });
  }
}