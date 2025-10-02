import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { Comment } from "../types/product";
import commentApi from "../api/commentApi";

export const fetchCommentsThunk = createAsyncThunk<Comment[], number>(
  "comments/fetch",
  async (productId) => {
    return await commentApi.getByProductId(productId);
  }
);

export const addCommentThunk = createAsyncThunk<Comment, Omit<Comment, "id">>(
  "comments/add",
  async (comment) => {
    return await commentApi.add(comment);
  }
);

export const removeCommentThunk = createAsyncThunk<number, number>(
  "comments/remove",
  async (id) => {
    await commentApi.remove(id);
    return id;
  }
);

const commentSlice = createSlice({
  name: "comments",
  initialState: [] as Comment[],
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCommentsThunk.fulfilled, (_, action) => action.payload)
      .addCase(addCommentThunk.fulfilled, (state, action) => {
        state.push(action.payload);
      })
      .addCase(removeCommentThunk.fulfilled, (state, action) =>
        state.filter(c => c.id !== action.payload)
      );
  },
});

export default commentSlice.reducer;
