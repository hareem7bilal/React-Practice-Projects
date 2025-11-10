import { configureStore } from "@reduxjs/toolkit";
import uiSlice from "./ui-slice";
import CartReducer from "./cart-slice";

const store = configureStore({
  reducer: { ui: uiSlice.reducer, cart: CartReducer }, // root reducer can be a single reducer function or a map of reducers
});

export default store;
