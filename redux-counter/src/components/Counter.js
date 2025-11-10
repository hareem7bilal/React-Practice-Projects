// import { Component } from 'react';
import classes from './Counter.module.css';
// allows us to select a part of the state managed by the store
// useStore gives us access to the entire store
// in class components, connect function can be used as a wrapper around sunch components to connect them to store
// connect function connects class-based components to redux. could also be used for functional components but hooks are more conveniant there
import { useSelector, useDispatch, connect } from 'react-redux';
import { counterActions } from '../store/counterSlice';

const Counter = () => {
  // by using useSelector, react redux automatically sets up a subscription to the redux store for this component
  // so the component will automatically recieve the latest counter when that data changes in the redux store
  // It is reactive and changes to the redux store will cause this component function to be reexecuted/reevaluated
  // when this component unmounts and is removed from the dom, react redux will automatically remove this subscription
  const counter = useSelector(state => state.counter.counter)
  const showCounter = useSelector(state => state.counter.showCounter)
  const dispatch = useDispatch()

  const toggleCounterHandler = () => {
    // dispatch({ type: "toggle"})
    dispatch(counterActions.toggleCounter())
  };

  const incrementHandler = () => {
    // dispatch({ type: "increment"})
    dispatch(counterActions.increment())
  }

  const increaseHandler = () => {
    // dispatch({ type: "increase", amount: 5 })
    dispatch(counterActions.increase(5)) // counterActions.increase(5) translates to {type: SOME_UNIQUE_IDENTIFIER, payload: 5}
  }

  const decrementHandler = () => {
    // dispatch({ type: "decrement"})
    dispatch(counterActions.decrement())
  }

  return (
    <main className={classes.counter}>
      <h1>Redux Counter</h1>
      {showCounter && <div className={classes.value}>{counter}</div>}
      <div>
        <button onClick={incrementHandler}>Increment</button>
        <button onClick={increaseHandler}>Increment By 5</button>
        <button onClick={decrementHandler}>Decrement</button>
      </div>
      <button onClick={toggleCounterHandler}>Toggle Counter</button>
    </main>
  );
};

export default Counter;

// class Counter extends Component {
//   // hooks are not usable in class based components
//   constructor() {
//     super() // must call super constructor in derived class before accessing 'this' or returning from derived constructor
//   } // constructor to initialise state (we dont have any right now)

//   toggleCounterHandler = () => { };

//   incrementHandler = () => {
//     this.props.increment()

//   }

//   decrementHandler = () => {
//     this.props.decrement()
//   }
//   render() {
//     return (
//       <main className={classes.counter}>
//         <h1>Redux Counter</h1>
//         <div className={classes.value}>{this.props.counter}</div>
//         <div>
//           {/* we need to bind to ensure that the "this" keyword inside these methods refers to the class */}
//           <button onClick={this.incrementHandler.bind(this)}>Increment</button>
//           <button onClick={this.decrementHandler.bind(this)}>Decrement</button>
//         </div>
//         <button onClick={this.toggleCounterHandler}>Toggle Counter</button>
//       </main>
//     );

//   }
// }

// const mapStateToProps = state => {
//   return {
//     counter: state.counter
//   }
// }

// const mapDispatchToProps = dispatch => {
//   return {
//     increment: () => dispatch({ type: "increment" }),
//     decrement: () => dispatch({ type: "decrement" })
//   }
// }

// // connect is a higher order component. We execute the connect function, which returns a new function, which we also execute and pass Counter as an arg to
// // we pass pointers to mapStateToProps and mapDispatchToProps to the connect function, not execute them
// // when using connect, react redux will still manage a subscription for you
// export default connect(mapStateToProps, mapDispatchToProps)(Counter);


