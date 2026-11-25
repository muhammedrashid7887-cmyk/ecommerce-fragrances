import { createSlice } from "@reduxjs/toolkit";

const dashboardSlice = createSlice({
  name: "dashboard",

  initialState: {
    products: [],
    users: [],
    orders: [],
    loading: false,
    error: null,
  },

  reducers: {},
});

export default dashboardSlice.reducer;