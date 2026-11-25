import { createSlice } from "@reduxjs/toolkit";

const WishList = createSlice({
  name: "fav",

  initialState: {
    data: JSON.parse(localStorage.getItem("favorites")) || {},
  },

  reducers: {
    addtofav: (state, action) => {
      const { userId, product } = action.payload;

      if (!state.data[userId]) {
        state.data[userId] = [];
      }

      const fav = state.data[userId].find(
        (a) => a.id === product.id
      );

      if (!fav) {
        state.data[userId].push(product);
      }

      localStorage.setItem(
        "favorites",
        JSON.stringify(state.data)
      );
    },

    removetofav: (state, action) => {
      const { userId, productId } = action.payload;

      state.data[userId] = (state.data[userId] || []).filter(
        (a) => a.id !== productId
      );

      localStorage.setItem(
        "favorites",
        JSON.stringify(state.data)
      );
    },
  },
});

export const { addtofav, removetofav } = WishList.actions;

export default WishList.reducer;