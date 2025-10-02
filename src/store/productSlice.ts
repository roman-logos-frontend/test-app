import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "../types/product";
import productApi from "../api/productApi";

export const fetchProductsThunk = createAsyncThunk("products/fetch", async () => {
  return productApi.getAll();
});

export const addProductThunk = createAsyncThunk(
  "products/add",
  async (product: Omit<Product, "id">) => productApi.add(product)
);

export const fetchProductByIdThunk = createAsyncThunk(
  "products/fetchById",
  async (id: number) => {
    return productApi.getById(id);
  }
);

export const updateProductThunk = createAsyncThunk(
  "products/update",
  async (product: Product) => productApi.update(product)
);

export const removeProductThunk = createAsyncThunk(
  "products/remove",
  async (id: number) => {
    await productApi.remove(id);
    return id;
  }
);


const productSlice = createSlice({
  name: "products",
  initialState: [] as Product[],
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductsThunk.fulfilled, (_, action: PayloadAction<Product[]>) => action.payload)
      .addCase(addProductThunk.fulfilled, (state, action: PayloadAction<Product>) => {
        state.push(action.payload);
      })
      .addCase(fetchProductByIdThunk.fulfilled, (state, action: PayloadAction<Product>) => {
        const index = state.findIndex((p) => p.id === action.payload.id);
        if (index !== -1) state[index] = action.payload;
        else state.push(action.payload);
      })
      .addCase(updateProductThunk.fulfilled, (state, action: PayloadAction<Product>) => {
        const index = state.findIndex(p => p.id === action.payload.id);
        if (index !== -1) state[index] = action.payload;
      })
      .addCase(removeProductThunk.fulfilled, (state, action: PayloadAction<number>) =>
        state.filter(p => p.id !== action.payload)
      );
  },
});

export default productSlice.reducer;
