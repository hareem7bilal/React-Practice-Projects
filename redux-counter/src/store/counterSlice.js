// import { createStore, combineReducers } from "redux"

// npm i @reduxjs/toolkit
// npm un redux
// redux library is already included in redux toolkit

// createReducer is also available but createSlice is more powerful
// when using redux toolkit and its functions like createSlice, we cant accidently manipulate the existing state
// because redux toolkit internally uses a package called Immer which automatically detects code like state.counter++
// and clones the existing state, create a new state object, keep all the state which we're not editing and overwrite the state which we are editing in an immutable way
// so we still have immutable code even though it doesnt look like it. We no longer have to copy manually and keep all the code we're not changing
import { createSlice} from "@reduxjs/toolkit";

const initialCounterState = { counter: 0, showCounter: true }

// we could create different slices in different files for different pieces of state that are not directly related, for maintainability
const counterSlice = createSlice({
    name: "counter",
    initialState: initialCounterState,
    reducers: {
        //createSlice automatically creates unique action identifiers for each of the reducers
        increment(state) {
            state.counter++;
        },
        decrement(state) {
            state.counter--;
        },
        increase(state, action) {
            state.counter += action.payload
        },
        toggleCounter(state) {
            state.showCounter = !state.showCounter
        }
    }
})

export default counterSlice.reducer
// counterSlice.actions gives us methods (called action creators) that match reducer names, that automatically create action objects with a type property and unique identifier per action
// we dont have to create action objects on our own, instead we can execute these action creator methods to dispatch actions which will trigger reducer methods
export const counterActions = counterSlice.actions


// const counterReducer = (state = initialState, action) => {
//     if (action.type === "increment") {
//         return {
//             // redux doesnt merge the change with the existing state, instead takes what you return and replaces/overwrites the existing state with it
//             // if we dont return showCounter property here, it will be undefined when the counter is incremented and will hide the counter because undefined is falsy
//             counter: state.counter + 1,
//             showCounter: state.showCounter
//         }

//         // You should never directly mutate or manipulate the existing state. Instead, always overwrite it by returning a brand new state snapshot
//         // Objects and arrays are reference values in JS. Never change the original state as it can lead to bugs, unpredictable behavior, and can make debugging tough
//         // Can have unwanted and unexpected side effects in bigger apps where your state gets out of sync and UI doesnt reflect your state correctly anymore
//         state.counter++;
//         return state;
//     }
//     if (action.type === "increase") {
//         return {
//             counter: state.counter + action.amount,
//             showCounter: state.showCounter
//         }
//     }
//     if (action.type === "decrement") {
//         return {
//             counter: state.counter - 1,
//             showCounter: state.showCounter
//         }
//     }
//     if (action.type === "toggle") {
//         return {
//             counter: state.counter,
//             showCounter: !state.showCounter
//         }
//     }

//     return state
// }

// const store = createStore(counterReducer) // pointing at the reducer function when we create the store
// export default store;