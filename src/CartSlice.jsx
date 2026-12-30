import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: {},
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const plant = action.payload;
      const existing = state.items[plant.id];
      if (existing) {
        state.items[plant.id] = { ...existing, quantity: existing.quantity + 1 };
      } else {
        state.items[plant.id] = {
          id: plant.id,
          name: plant.name,
          price: plant.price,
          img: plant.img,
          quantity: 1,
        };
      }
    },
    increment: (state, action) => {
      const item = state.items[action.payload];
      if (item) item.quantity += 1;
    },
    decrement: (state, action) => {
      const item = state.items[action.payload];
      if (item) {
        item.quantity -= 1;
        if (item.quantity <= 0) delete state.items[action.payload];
      }
    },
    remove: (state, action) => {
      delete state.items[action.payload];
    },
  },
});

export const { addToCart, increment, decrement, remove } = cartSlice.actions;

export const selectCartItems = (state) => Object.values(state.cart.items);

export const selectCartCount = (state) =>
  Object.values(state.cart.items).reduce((sum, i) => sum + i.quantity, 0);

export const selectCartTotal = (state) =>
  Object.values(state.cart.items).reduce((sum, i) => sum + i.quantity * i.price, 0);

export default cartSlice.reducer;
