import { createSlice } from '@reduxjs/toolkit';

let nextId = 1;

const toastSlice = createSlice({
  name: 'toast',
  initialState: {
    items: [],
  },
  reducers: {
    addToast: {
      reducer(state, action) {
        // Keep at most 4 toasts visible at once
        state.items.push(action.payload);
        if (state.items.length > 4) state.items.shift();
      },
      prepare({ message, type = 'info' }) {
        return { payload: { id: nextId++, message, type } };
      },
    },
    removeToast(state, action) {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
  },
});

export const { addToast, removeToast } = toastSlice.actions;
export default toastSlice.reducer;
