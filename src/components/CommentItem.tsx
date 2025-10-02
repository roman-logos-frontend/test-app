import React from "react";
import { Comment } from "../types/product";

interface CommentItemProps {
  comment: Comment;
  onDelete: (id: number) => void; 
}

const CommentItem: React.FC<CommentItemProps> = ({ comment, onDelete }) => {
  return (
    <div style={{ border: "1px solid #ccc", padding: "5px", marginBottom: "5px" }}>
      <p>
        {comment.description} <small>({comment.date})</small>
      </p>
      <button onClick={() => onDelete(comment.id)}>Delete</button>
    </div>
  );
};

export default CommentItem;
