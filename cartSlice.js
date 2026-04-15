import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: []
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {

    addToCart: (state, action) => {

      const item = action.payload;

      const existingItem = state.cartItems.find(
        (product) => product.id === item.id
      );

      if (existingItem) {

        existingItem.quantity += 1;

      } else {

        state.cartItems.push({
          ...item,
          quantity: 1
        });

      }
    },

    removeFromCart: (state, action) => {

      const id = action.payload;

      const existingItem = state.cartItems.find(
        (product) => product.id === id
      );

      if (existingItem && existingItem.quantity > 1) {

        existingItem.quantity -= 1;

      } else {

        state.cartItems = state.cartItems.filter(
          (product) => product.id !== id
        );

      }

    }

  }
});

export const { addToCart, removeFromCart } = cartSlice.actions;

export default cartSlice.reducer;