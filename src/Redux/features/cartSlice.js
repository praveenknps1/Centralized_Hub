// src/store/features/cartSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  arr: [],
  totalAmount: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.arr.find((item) => item.id === action.payload.id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.arr.push({ ...action.payload, quantity: 1 });
      }
    },
    increaseQty: (state, action) => {
      const item = state.arr.find((item) => item.id === action.payload);
      if (item) item.quantity += 1;
    },
    decreaseQty: (state, action) => {
      const item = state.arr.find((item) => item.id === action.payload);
      if (item && item.quantity > 1) item.quantity -= 1;
    },
    removeItem: (state, action) => {
      state.arr = state.arr.filter((item) => item.id !== action.payload);
    },
    updateTotal: (state, action) => {
      state.totalAmount = action.payload;
    },
  },
});

export const { addToCart, increaseQty, decreaseQty, removeItem, updateTotal } = cartSlice.actions;
export default cartSlice.reducer;
