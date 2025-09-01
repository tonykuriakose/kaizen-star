import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import treatmentReducer from './slices/treatmentSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    treatments: treatmentReducer,
  },
});

export default store;