import React, { useState } from "react";
import { Comment } from "../types/product";

interface CommentModalProps {
  productId: number;
  onClose: () => void;
  onSubmit: (comment: Omit<Comment, "id">) => void;
}

const CommentModal: React.FC<CommentModalProps> = ({ productId, onClose, onSubmit }) => {
  const [description, setDescription] = useState("");

  const handleSubmit = () => {
    if (!description.trim()) {
      alert("Comment cannot be empty");
      return;
    }

    onSubmit({
      productId,
      description,
      date: new Date().toLocaleString(),
    });
    onClose();
  };

  return (
    <div className="modal" style={{ border: "1px solid black", padding: "20px", background: "white" }}>
      <textarea
        value={description}
        onChange={e => setDescription(e.target.value)}
        placeholder="Enter comment"
      />
      <br />
      <button onClick={handleSubmit}>Add Comment</button>
      <button onClick={onClose}>Cancel</button>
    </div>
  );
};

export default CommentModal;
