import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  searchQuery: '',
  category: 'all',
  sortBy: '',
  order: 'asc',
  minPrice: '',
  maxPrice: '',
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
    },
    setCategory(state, action) {
      state.category = action.payload || 'all';
    },
    setSort(state, action) {
      state.sortBy = action.payload.sortBy || '';
      state.order = action.payload.order || 'asc';
    },
    setPriceRange(state, action) {
      state.minPrice = action.payload.minPrice ?? state.minPrice;
      state.maxPrice = action.payload.maxPrice ?? state.maxPrice;
    },
    syncFiltersFromUrl(state, action) {
      const { q = '', category = 'all', sortBy = '', order = 'asc', minPrice = '', maxPrice = '' } =
        action.payload;
      state.searchQuery = q;
      state.category = category;
      state.sortBy = sortBy;
      state.order = order;
      state.minPrice = minPrice;
      state.maxPrice = maxPrice;
    },
    resetFilters() {
      return initialState;
    },
  },
});

export const {
  setSearchQuery,
  setCategory,
  setSort,
  setPriceRange,
  syncFiltersFromUrl,
  resetFilters,
} = filtersSlice.actions;

export default filtersSlice.reducer;
