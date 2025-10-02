import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { RootState, AppDispatch } from "../store";
import { Product } from "../types/product";
import {
  fetchProductsThunk,
  addProductThunk,
  updateProductThunk,
  removeProductThunk,
} from "../store/productSlice";
import ProductModal from "./ProductModal";
import ConfirmModal from "./ConfirmModal";

type SortOption = "name" | "count";

const ProductList: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const products = useSelector((state: RootState) => state.products);

  const [addModal, setAddModal] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>("name");

  useEffect(() => {
    dispatch(fetchProductsThunk());
  }, [dispatch]);

  const handleAdd = (product: Omit<Product, "id">) => dispatch(addProductThunk(product));

  const handleEdit = (productData: Product | Omit<Product, "id">) => {
    if ("id" in productData) dispatch(updateProductThunk(productData));
    setEditProduct(null);
  };

  const handleDelete = () => {
    if (confirmDeleteId !== null) dispatch(removeProductThunk(confirmDeleteId));
    setConfirmDeleteId(null);
  };

  const sortedProducts = [...products].sort((a, b) => {
    if (sortBy === "name") {
      const nameCompare = a.name.localeCompare(b.name);
      if (nameCompare !== 0) return nameCompare;
      return a.count - b.count;
    } else if (sortBy === "count") {
      const countCompare = a.count - b.count;
      if (countCompare !== 0) return countCompare;
      return a.name.localeCompare(b.name);
    }
    return 0;
  });


  return (
    <div>
      <button onClick={() => setAddModal(true)}>Add Product</button>

      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value as SortOption)}
        style={{ marginLeft: "20px" }}
      >
        <option value="name">Sort by Name</option>
        <option value="count">Sort by Count</option>
      </select>

      {addModal && <ProductModal onClose={() => setAddModal(false)} onSubmit={handleAdd} />}
      {editProduct && (
        <ProductModal
          product={editProduct}
          onClose={() => setEditProduct(null)}
          onSubmit={handleEdit}
        />
      )}

      {confirmDeleteId !== null && (
        <ConfirmModal
          message="Are you sure to delete this product?"
          onConfirm={handleDelete}
          onCancel={() => setConfirmDeleteId(null)}
        />
      )}

      <ul>
        {sortedProducts.map((p) => (
          <li key={p.id} style={{ border: "1px solid black", padding: "10px", marginBottom: "10px" }}>
            <h3>{p.name}</h3>
            <p>Count: {p.count}</p>
            <p>Weight: {p.weight}</p>
            <img src={p.imageUrl || undefined} alt={p.name} width={100} />
            <br />
            <button onClick={() => setEditProduct(p)}>Edit</button>
            <button onClick={() => navigate(`/products/${p.id}`)}>View</button>
            <button onClick={() => setConfirmDeleteId(p.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;
