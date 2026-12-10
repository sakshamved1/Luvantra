import { configureStore } from '@reduxjs/toolkit';
import authReducer from './auth/authSlice';
import cartReducer from './cart/cartSlice';
import filtersReducer from './filters/filtersSlice';
import productsReducer from './products/productsSlice';
import toastReducer from './toast/toastSlice';
import wishlistReducer from './wishlist/wishlistSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer,
    filters: filtersReducer,
    products: productsReducer,
    toast: toastReducer,
    wishlist: wishlistReducer,
  },
});

export default store;
