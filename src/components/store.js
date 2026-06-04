
import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './counterSlice'; // 這對應到上面的 export default

// 確保有寫 export const store
export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});
