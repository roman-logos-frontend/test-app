import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./productSlice";
import commentReducer from "./commentSlice";

export const store = configureStore({
  reducer: {
    products: productReducer,
    comments: commentReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
