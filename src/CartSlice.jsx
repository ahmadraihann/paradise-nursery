import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: {},
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const plant = action.payload;
      const existing = state.items[plant.id];
      if (existing) {
        existing.quantity += 1;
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
    removeItem: (state, action) => {
      delete state.items[action.payload];
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items[id];
      if (!item) return;
      if (quantity <= 0) {
        delete state.items[id];
      } else {
        item.quantity = quantity;
      }
    },
  },
});

export const { addItem, removeItem, updateQuantity } = cartSlice.actions;

export const selectCartItems = (state) => Object.values(state.cart.items);

export const selectCartCount = (state) =>
  Object.values(state.cart.items).reduce((sum, i) => sum + i.quantity, 0);

export const selectCartTotal = (state) =>
  Object.values(state.cart.items).reduce((sum, i) => sum + i.quantity * i.price, 0);

export default cartSlice.reducer;
