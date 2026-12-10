import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  getCategories,
  getProductById,
  getProducts,
  getProductsByCategory,
  searchProducts,
} from '../../services/api';

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async ({ q, category, sortBy, order, limit = 12, skip = 0, append = false }) => {
    const query = q?.trim();
    let data;

    if (query) {
      data = await searchProducts({ q: query, limit, skip, sortBy, order });
    } else if (category && category !== 'all') {
      data = await getProductsByCategory({ slug: category, limit, skip, sortBy, order });
    } else {
      data = await getProducts({ limit, skip, sortBy, order });
    }

    return { ...data, append };
  }
);

export const fetchCategories = createAsyncThunk(
  'products/fetchCategories',
  async () => {
    const data = await getCategories();
    return data.map((item) =>
      typeof item === 'string'
        ? { slug: item, name: item.replace(/-/g, ' ') }
        : { slug: item.slug, name: item.name }
    );
  }
);

export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (id) => getProductById(id)
);

const initialState = {
  items: [],
  total: 0,
  limit: 12,
  loading: false,
  loadingMore: false,
  error: null,
  categories: [],
  categoriesLoading: false,
  categoriesError: null,
  selectedProduct: null,
  detailLoading: false,
  detailError: null,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    clearSelectedProduct(state) {
      state.selectedProduct = null;
      state.detailError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state, action) => {
        if (action.meta.arg?.append) {
          state.loadingMore = true;
        } else {
          state.loading = true;
        }
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        const { products, total, append } = action.payload;
        state.loading = false;
        state.loadingMore = false;
        state.total = total;
        if (append) {
          const existingIds = new Set(state.items.map((p) => p.id));
          const next = products.filter((p) => !existingIds.has(p.id));
          state.items.push(...next);
        } else {
          state.items = products;
        }
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.loadingMore = false;
        state.error = action.error.message || 'Failed to load products.';
      })
      .addCase(fetchCategories.pending, (state) => {
        state.categoriesLoading = true;
        state.categoriesError = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categoriesLoading = false;
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.categoriesLoading = false;
        state.categoriesError = action.error.message || 'Failed to load categories.';
      })
      .addCase(fetchProductById.pending, (state) => {
        state.detailLoading = true;
        state.detailError = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.detailLoading = false;
        state.selectedProduct = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.detailLoading = false;
        state.detailError = action.error.message || 'Failed to load product.';
      });
  },
});

export const { clearSelectedProduct } = productsSlice.actions;
export default productsSlice.reducer;
