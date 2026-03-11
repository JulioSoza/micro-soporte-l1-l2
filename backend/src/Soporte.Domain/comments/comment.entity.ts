export interface CommentEntity {
  comment_id: string;
  ticket_id: string;
  user_id: string;
  content: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  user_full_name?: string | null;
}