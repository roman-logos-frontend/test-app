import React, { useState } from "react";
import { Product } from "../types/product";

interface ProductModalProps {
  onClose: () => void;
  onSubmit: (product: Product | Omit<Product, "id">) => void;
  product?: Product;
}

const ProductModal: React.FC<ProductModalProps> = ({ onClose, onSubmit, product }) => {
  const [name, setName] = useState(product?.name || "");
  const [count, setCount] = useState(product?.count || 0);
  const [imageUrl, setImageUrl] = useState(product?.imageUrl || "");
  const [width, setWidth] = useState(product?.size.width || 0);
  const [height, setHeight] = useState(product?.size.height || 0);
  const [weight, setWeight] = useState(product?.weight || "");

  const handleSubmit = () => {
    if (!name || !count || !width || !height || !weight) return;

    const productData: Product | Omit<Product, "id"> = product
      ? { ...product, name, count, imageUrl, size: { width, height }, weight }
      : { name, count, imageUrl, size: { width, height }, weight, comments: [] };

    onSubmit(productData);
    onClose();
  };

  return (
    <div className="modal">
      <h3>{product ? "Edit Product" : "Add Product"}</h3>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" />
      <input type="number" value={count} onChange={e => setCount(+e.target.value)} placeholder="Count" />
      <input value={imageUrl} onChange={e => setImageUrl(e.target.value)} placeholder="Image URL" />
      <input type="number" value={width} onChange={e => setWidth(+e.target.value)} placeholder="Width" />
      <input type="number" value={height} onChange={e => setHeight(+e.target.value)} placeholder="Height" />
      <input value={weight} onChange={e => setWeight(e.target.value)} placeholder="Weight" />
      <button onClick={handleSubmit}>Confirm</button>
      <button onClick={onClose}>Cancel</button>
    </div>
  );
};

export default ProductModal;
