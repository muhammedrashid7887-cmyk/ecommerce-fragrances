
import { configureStore } from "@reduxjs/toolkit";
import cartSlice from "./Slices/cartSlice";
import WishList from "./Slices/wishlistSlice";
import authSlice from "./Slices/authSlice";
import dashboardSlice from './Slices/dashboardSlice'

const store = configureStore({
  reducer: {
    cart: cartSlice,
    dashboard : dashboardSlice,
    fav: WishList,
    auth: authSlice,
  },
});

export default store;
