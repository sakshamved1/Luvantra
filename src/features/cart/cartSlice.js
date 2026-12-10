import { createSlice } from '@reduxjs/toolkit';

const CART_STORAGE_KEY = 'Luvantra_cart';

// Rehydrate persisted cart safely on startup
function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCartToStorage(items) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

const initialState = {
  items: loadCartFromStorage(),
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const { product, quantity = 1 } = action.payload;
      const existing = state.items.find((item) => item.id === product.id);
      const maxStock = product.stock ?? 99;

      if (existing) {
        existing.quantity = Math.min(maxStock, existing.quantity + quantity);
      } else {
        state.items.push({
          id: product.id,
          title: product.title,
          price: Number(product.price),
          discountPercentage: Number(product.discountPercentage || 0),
          thumbnail: product.thumbnail,
          stock: maxStock,
          quantity: Math.min(maxStock, Math.max(1, quantity)),
        });
      }
      saveCartToStorage(state.items);
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
      saveCartToStorage(state.items);
    },
    increaseQuantity(state, action) {
      const item = state.items.find((i) => i.id === action.payload);
      if (item && item.quantity < (item.stock ?? 99)) {
        item.quantity += 1;
        saveCartToStorage(state.items);
      }
    },
    decreaseQuantity(state, action) {
      const item = state.items.find((i) => i.id === action.payload);
      if (!item) return;
      if (item.quantity <= 1) {
        state.items = state.items.filter((i) => i.id !== action.payload);
      } else {
        item.quantity -= 1;
      }
      saveCartToStorage(state.items);
    },
    clearCart(state) {
      state.items = [];
      saveCartToStorage(state.items);
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;

export const selectCartItemCount = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);

export const selectCartGrandTotal = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

// DummyJSON prices are already discounted, so back-calculate original subtotal
export const selectCartSubtotal = (state) =>
  state.cart.items.reduce((sum, item) => {
    const discount = item.discountPercentage || 0;
    const unitOriginal =
      discount > 0 && discount < 100
        ? item.price / (1 - discount / 100)
        : item.price;
    return sum + unitOriginal * item.quantity;
  }, 0);

export const selectCartTotalDiscount = (state) => {
  const subtotal = selectCartSubtotal(state);
  const grandTotal = selectCartGrandTotal(state);
  return Math.max(0, subtotal - grandTotal);
};

export default cartSlice.reducer;
