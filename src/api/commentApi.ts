import { Comment } from "../types/product";

const API_URL = "http://localhost:3001";

const commentApi = {
  getByProductId: async (productId: number): Promise<Comment[]> => {
    const res = await fetch(`${API_URL}/comments?productId=${productId}`);
    return res.json();
  },

  add: async (comment: Omit<Comment, "id">): Promise<Comment> => {
    const res = await fetch(`${API_URL}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(comment),
    });
    return res.json();
  },

  remove: async (id: number) => {
    await fetch(`${API_URL}/comments/${id}`, { method: "DELETE" });
  },
};

export default commentApi;
