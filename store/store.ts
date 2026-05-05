import { configureStore } from '@reduxjs/toolkit';
import userReducer from './slices/userSlice';
import apiReducer from './slices/apiSlice';

export const store = configureStore({
  reducer: {
    user: userReducer,
    api: apiReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
