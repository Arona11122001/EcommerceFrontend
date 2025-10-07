import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  users: [],
  currentUser: null,
  loading: false,
  error: null,
  totalPages: 0,
  totalElements: 0,
  currentPage: 0,
};

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUsers: (state, action) => {
      state.users = action.payload.content || action.payload;
      state.totalPages = action.payload.totalPages || 0;
      state.totalElements = action.payload.totalElements || action.payload.length;
      state.currentPage = action.payload.number || 0;
    },
    setCurrentUser: (state, action) => {
      state.currentUser = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { setUsers, setCurrentUser, setLoading, setError, clearError } = userSlice.actions;
export default userSlice.reducer;