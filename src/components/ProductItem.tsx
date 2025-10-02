import React, { useState } from "react";
import { Product } from "../types/product";
import ProductModal from "./ProductModal";

interface ProductItemProps {
  product: Product;
  onDelete: (id: number) => void;
  onEdit: (product: Product) => void;
}

const ProductItem: React.FC<ProductItemProps> = ({ product, onDelete, onEdit }) => {
  const [editModal, setEditModal] = useState(false);

  const handleEdit = (updatedProduct: Omit<Product, "id">) => {
    onEdit({ ...updatedProduct, id: product.id });
    setEditModal(false);
  };

  return (
    <div style={{ border: "1px solid black", padding: "10px", marginBottom: "10px" }}>
      <h2>{product.name}</h2>
      <p>Count: {product.count}</p>
      <p>Weight: {product.weight}</p>
      <img src={product.imageUrl} alt={product.name} width={100} />
      <br />
      <button onClick={() => setEditModal(true)}>Edit</button>
      <button onClick={() => onDelete(product.id)}>Delete</button>

      {editModal && (
        <ProductModal
          product={product}
          onClose={() => setEditModal(false)}
          onSubmit={handleEdit}
        />
      )}
    </div>
  );
};

export default ProductItem;
