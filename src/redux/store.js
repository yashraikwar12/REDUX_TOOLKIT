import { configureStore } from "@reduxjs/toolkit";
import cartreducer from "./slice";
import productReducer from "./productSlice";
export const store = configureStore({
  reducer: {
    cart: cartreducer,
    product: productReducer,
  },
});
