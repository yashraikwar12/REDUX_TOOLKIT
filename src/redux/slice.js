import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: localStorage.getItem("cart")
    ? JSON.parse(localStorage.getItem("cart"))
    : [],
};
const addToCart = createSlice({
  name: "cart",
  initialState,
  reducers: {
    add: (state, action) => {
      state.items.push(action.payload);
      localStorage.setItem("cart", JSON.stringify(state.items));
    },
    remove: (state, action) => {
      const data = state.items.filter((val) => val.id !== action.payload.id);
      state.items = data;
      localStorage.setItem("cart", JSON.stringify(state.items));
    },
    res: (state) => {
      state.items = [];
    },
  },
});
export const { add, remove, res } = addToCart.actions;
export default addToCart.reducer;
