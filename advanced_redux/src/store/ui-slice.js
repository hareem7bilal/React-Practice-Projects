import { createSlice } from "@reduxjs/toolkit";

const initialUIState = { cartIsVisible: false, notification: null };

const uiSlice = createSlice({
  name: "ui",
  initialState: initialUIState,
  reducers: {
    toggle(state) {
      // we're not really mutating the state even though it looks like we do
      // redux toolkit will capture this code and use another third party library (Immer) to translate it to immutable code which creates a new state object instead of manipulating the existing one
      state.cartIsVisible = !state.cartIsVisible;
    },
    showNotification(state, action) {
      state.notification = {
        status: action.payload.status,
        title: action.payload.title,
        message: action.payload.message,
      };
    },
  },
});

export default uiSlice;

export const { toggle, showNotification } = uiSlice.actions; //named export
