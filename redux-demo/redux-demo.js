// Node js allows us to us JS outside the browser
// npm init -y - gives us a package.json file to install third party packages
// npm install redux - gives us package-lock.json and node_modules which contains redux and its dependencies
// Redux is not a library restricted to React, you can use it in any JS project
const redux = require("redux");


// this store should manage some data, which is determined by reducer functions
// the reducer functions will produce new state snapshots whenever actions reach them
// when we run this code for the first time, reducer will be executed with a default action that will spit out initial state
// reducer => input(old state + dispatched action) = output (new state object)
// reducer is a pure function (same input always leads to same output and there are no side effects inside that function)
// no side effects mean that there should be no http requests or writing/fetching something from local storage

// the new state returned by the reducer can be any value type, not just an object. It can be a number or a string, but in reality it will often be an object
const counterReducer = (state = { counter: 0 }, action) => {
    if (action.type === "increment") {
        return {
            counter: state.counter + 1
        }
    }

    if (action.type === "decrement") {
        return {
            counter: state.counter - 1
        }
    }

    // for the initialisation action, we return the default unchanged state
    return state

}

// when the store is initialised, redux will execute the reducer for the first time
const store = redux.createStore(counterReducer);

// console.log(store.getState())

const counterSubscriber = () => {
    const latestState = store.getState()
    console.log(latestState)
}

store.subscribe(counterSubscriber)
// action is a JS object with a type property. We're dispatching an action that causes the reducer function to run
store.dispatch({
    type: "increment",
})
store.dispatch({
    type: "decrement",
})

