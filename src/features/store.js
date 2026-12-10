import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cart/cartSlice';
import authReducer from './auth/authSlice';
import filtersReducer from './filters/filtersSlice';
import productsReducer from './products/productsSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer,
    filters: filtersReducer,
    products: productsReducer,
  },
});

export default store;
