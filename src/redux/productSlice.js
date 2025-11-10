import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk("products", async () => {
  const respone = await fetch("https://dummyjson.com/products").then((res) =>
    res.json()
  );
  return respone.products;
});
const initialState = {
  items: [],
  status: undefined,
  error: null,
};

const productsSlice = createSlice({
  name: "productsSlice",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.status = "success";
      state.items = action.payload;
    });
  },
});

export default productsSlice.reducer;
