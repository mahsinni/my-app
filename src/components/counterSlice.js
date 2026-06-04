import { createSlice } from '@reduxjs/toolkit';

export const counterSlice = createSlice({
  name: 'counter',
  initialState: {
    value: 0,
  },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
  },
});

// 這裡一定要匯出，否則 Counter 組件找不到 increment 和 decrement
export const { increment, decrement } = counterSlice.actions;

// 這裡一定要匯出 default，否則 store.js 找不到 counterReducer
export default counterSlice.reducer;