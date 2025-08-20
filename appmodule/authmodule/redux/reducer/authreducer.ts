import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { authState } from './auth.types';
import { resetState } from '@/basemodule/redux/actions/BaseAction';
import { REHYDRATE } from 'redux-persist';
const initialState: authState = {
  isAuthenticated: false,
  loginLoading: false,
  signInEmailPassword: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signInEmailPassword(state, action: PayloadAction<{ email: string; password: string }>) {
      state.loginLoading = true;   // ✅ start loading
    },
    signInEmailPasswordSuccess(state) {
      state.loginLoading = false;  // ✅ stop loading
      state.isAuthenticated = true;
    },
    signInEmailPasswordFailure(state) {
      state.loginLoading = false;  // ✅ stop loading
      state.isAuthenticated = false;
    },
    logout(state) {
      state.isAuthenticated = false;
      state.loginLoading = false;  // ✅ reset on logout
    },
    
  },
  extraReducers: (builder) => {
    builder
      .addCase(resetState, () => initialState)
      .addMatcher(
        (action) => action.type === REHYDRATE,
        (state, action) => {
          // reset loading on rehydration
          state.loginLoading = false;
        }
      );
  },
});

export const {
  signInEmailPassword,
  signInEmailPasswordSuccess,
  signInEmailPasswordFailure,
  logout,
} = authSlice.actions;

export default authSlice.reducer;
