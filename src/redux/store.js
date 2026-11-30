import { configureStore } from '@reduxjs/toolkit';
import studentReducer from './slices/studentSlice';
import historyReducer from './slices/historySlice';

const store = configureStore({
  reducer: {
    student: studentReducer,
    history: historyReducer,
  },
});

export default store;
