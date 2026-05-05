import { createSlice } from '@reduxjs/toolkit';

interface ApiState {
  loading: boolean;
  error: string | null;
  success: boolean;
}

const initialState: ApiState = {
  loading: false,
  error: null,
  success: false,
};

const apiSlice = createSlice({
  name: 'api',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    setSuccess: (state, action) => {
      state.success = action.payload;
    },
    resetApiState: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
    },
  },
});

export const { setLoading, setError, setSuccess, resetApiState } = apiSlice.actions;
export default apiSlice.reducer;
