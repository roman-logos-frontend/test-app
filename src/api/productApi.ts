import { Product } from "../types/product";

const API_URL = "http://localhost:3001/products";

const productApi = {
  getAll: async (): Promise<Product[]> => {
    const res = await fetch(API_URL);
    return res.json();
  },

  getById: async (id: number): Promise<Product> => {
    const res = await fetch(`${API_URL}/${id}`);
    if (!res.ok) throw new Error(`Product with id ${id} not found`);
    return res.json();
  },

  add: async (product: Omit<Product, "id">): Promise<Product> => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
    return res.json();
  },

  update: async (product: Product): Promise<Product> => {
    const res = await fetch(`${API_URL}/${product.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
    return res.json();
  },

  remove: async (id: number) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  },
};

export default productApi;
