import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: JSON.parse(localStorage.getItem("user")) || null,
  admin: JSON.parse(localStorage.getItem("admin")) || null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    login: (state, action) => {
      state.user = action.payload;
      state.admin = null;
    },

    logout: (state) => {
      state.user = null;
    },

    adminLogin: (state, action) => {
      state.admin = action.payload;
      state.user = null;
    },

    adminLogout: (state) => {
      state.admin = null;
    },
  },
});

export const {
  login,
  logout,
  adminLogin,
  adminLogout,
} = authSlice.actions;

export default authSlice.reducer;