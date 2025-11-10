import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";
import authReducer from "./authSlice";

// only 1 reducer from 1 slice can be passed to createStore
// const store = createStore(counterSlice.reducer)
// merges multiple reducers into 1 big reducer. Because redux wants 1 main reducer function which is responsible for global state
const store = configureStore({
    // reducer: counterSlice.reducer
    reducer: { counter: counterReducer, auth: authReducer } // combining multiple slices and their reducers
})
export default store;
