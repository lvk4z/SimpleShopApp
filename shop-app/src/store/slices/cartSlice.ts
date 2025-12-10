import { createSlice } from "@reduxjs/toolkit";
import type { Product, Item } from "../../types/product";
import type { PayloadAction } from "@reduxjs/toolkit";

interface CartState {
  items: Item[];
}

const STORAGE_KEY = "shop-cart";

const loadCartFromStorage = (): Item[] => {
  try {
    const serializedData = localStorage.getItem(STORAGE_KEY);
    if (serializedData === null) {
      return [];
    }
    return JSON.parse(serializedData);
  } catch (err) {
    console.error("Error at loading data from storage");
    return [];
  }
};

const initialState: CartState = {
  items: loadCartFromStorage(),
};

const saveCartToStorage = (items: Item[]): void => {
  try {
    const serializedData = JSON.stringify(items);
    localStorage.setItem(STORAGE_KEY, serializedData);
  } catch (err) {
    console.error("Error during saving to storage");
  }
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
      const existingItem = state.items.find(
        (item) => item.product.id === action.payload.id
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          product: action.payload,
          quantity: 1,
        });
      }
      saveCartToStorage(state.items);
    },

    removeFromCart: (state, action: PayloadAction<number>) => {
      const existingItem = state.items.find(
        (items) => items.product.id === action.payload
      );

      if (existingItem) {
        if (existingItem.quantity > 1) {
          existingItem.quantity -= 1;
        } else {
          state.items = state.items.filter(
            (item) => item.product.id !== action.payload
          );
        }
      }
      saveCartToStorage(state.items);
    },

    clearCart: (state) => {
      state.items = [];
      saveCartToStorage(state.items);
    },

    setQuantity: (
      state,
      action: PayloadAction<{ productId: number; quantity: number }>
    ) => {
      const existingItem = state.items.find(
        (item) => item.product.id === action.payload.productId
      );

      if (existingItem) {
        if (action.payload.quantity <= 0) {
          state.items = state.items.filter(
            (item) => item.product.id !== action.payload.productId
          );
        } else {
          existingItem.quantity = action.payload.quantity;
        }
      }
      saveCartToStorage(state.items);
    },
  },
});

export const { addToCart, removeFromCart, clearCart, setQuantity } =
  cartSlice.actions;
export default cartSlice.reducer;
