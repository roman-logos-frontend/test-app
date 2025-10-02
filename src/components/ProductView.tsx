import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../store";
import { Product, Comment } from "../types/product";
import {
  fetchCommentsThunk,
  addCommentThunk,
  removeCommentThunk,
} from "../store/commentSlice";
import { fetchProductByIdThunk, updateProductThunk } from "../store/productSlice";
import ProductModal from "./ProductModal";
import CommentModal from "./CommentModal";
import CommentItem from "./CommentItem";

const ProductView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const productId = Number(id);

  const product = useSelector((state: RootState) =>
    state.products.find((p) => p.id === productId)
  );

  const comments = useSelector((state: RootState) =>
    state.comments.filter((c) => c.productId === productId)
  );

  const [editModal, setEditModal] = useState(false);
  const [commentModal, setCommentModal] = useState(false);

  useEffect(() => {
    if (id) dispatch(fetchProductByIdThunk(productId));
    if (id) dispatch(fetchCommentsThunk(productId));
  }, [dispatch, id, productId]);

  if (!product) return <div>Loading product...</div>;

  const handleEdit = (productData: Product | Omit<Product, "id">) => {
    if ("id" in productData) {
      dispatch(updateProductThunk(productData));
      setEditModal(false);
    }
  };

  const handleAddComment = (comment: Omit<Comment, "id">) =>
    dispatch(addCommentThunk(comment));

  const handleDeleteComment = (commentId: number) =>
    dispatch(removeCommentThunk(commentId));

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto" }}>
      <h2>{product.name}</h2>
      <p>Count: {product.count}</p>
      <p>Weight: {product.weight}</p>
      <p>Size: {product.size.width} x {product.size.height}</p>
      {product.imageUrl && (
        <img src={product.imageUrl} alt={product.name} style={{ maxWidth: "100%" }} />
      )}
      <br />
      <button onClick={() => setEditModal(true)}>Edit Product</button>
      <button onClick={() => setCommentModal(true)}>Add Comment</button>

      {editModal && (
        <ProductModal
          product={product}
          onClose={() => setEditModal(false)}
          onSubmit={handleEdit}
        />
      )}

      {commentModal && (
        <CommentModal
          productId={product.id}
          onClose={() => setCommentModal(false)}
          onSubmit={handleAddComment}
        />
      )}

      <h3>Comments:</h3>
      {comments.length === 0 && <p>No comments yet.</p>}
      {comments.map((c) => (
        <CommentItem
          key={c.id}
          comment={c}
          onDelete={() => handleDeleteComment(c.id)}
        />
      ))}
    </div>
  );
};

export default ProductView;
