import { useState, memo, useCallback, useMemo, useEffect } from "react";
import IconButton from "../UI/IconButton.jsx";
import MinusIcon from "../UI/Icons/MinusIcon.jsx";
import PlusIcon from "../UI/Icons/PlusIcon.jsx";
import CounterOutput from "./CounterOutput.jsx";
import { log } from "../../log.js";
import CounterHistory from "./CounterHistory.jsx";

function isPrime(number) {
  log("Calculating if is prime number", 2, "other");
  if (number <= 1) {
    return false;
  }

  const limit = Math.sqrt(number);

  for (let i = 2; i <= limit; i++) {
    if (number % i === 0) {
      return false;
    }
  }

  return true;
}
//memo will take a look at the props of the component function (external changes)
//Whenever the component function would normally execute again, memo compares the old and new prop values
//If they're the same, component function execution will be prevented
//memo only prevents function executions that are triggered by the parent component. Also, it doesnt look at internal state changes
//dont wrap memo around all components, only components high up in the component tree to prevent nested components from executing
//Overusing memo means that React always has to check the props before executing the function
//checking prop values for equality also costs some performance. Dont use it in components where props change frequently
//alternative to memo: component composition
const Counter = memo(function Counter({ initialCount }) {
  log("<Counter /> rendered", 1);
  //memo is wrapped around component functions
  //useMemo is wrapped around normal functions that are executed in component functions
  //useMemo should be used if you have a complex, slow calculation that you want to prevent
  //dont overuse it because it will cause extra dependency value comparison and performance overhead
  const initialCountIsPrime = useMemo(
    () => isPrime(initialCount),
    [initialCount]
  );

  // useEffect(() => {
  //   setCounterChanges([{ value: initialCount, id: Math.random() * 1000 }]);
  // }, [initialCount]);

  // const [counter, setCounter] = useState(initialCount);
  const [counterChanges, setCounterChanges] = useState([
    { value: initialCount, id: Math.random() * 1000 },
  ]);

  const currentCounter = counterChanges.reduce(
    (prevCounter, counterChange) => prevCounter + counterChange.value,
    0
  );

  //These function that are objects in JS will be recreated each time the counter component function executes
  //It does not matter that the code inside these functions does not change
  //They will be different objects in memory compared to the last execution
  //useCallback is used to avoid function recreation - when function is used as useEffect dependency, or in memo to prevent unnecessary function executions
  const handleDecrement = useCallback(function handleDecrement() {
    // setCounter((prevCounter) => prevCounter - 1);
    //the function inside setCounter is guaranteed to be the most recent version of the state
    //if you have multiple state updates occurring simultaneously in the same function, you will not end up with multiple component function executions
    //React will batch all state updates and execute the component function only once
    setCounterChanges((prevCounterChanges) => [
      { value: -1, id: Math.random() * 1000 },
      ...prevCounterChanges,
    ]);
  }, []);

  //in dependencies array, list prop/state/context values for which function recreation is necessary
  //we are only using a state updating function here, and those are guaranteed to never change by React
  const handleIncrement = useCallback(function handleIncrement() {
    // setCounter((prevCounter) => prevCounter + 1);
    setCounterChanges((prevCounterChanges) => [
      { value: 1, id: Math.random() * 1000 },
      ...prevCounterChanges,
    ]);
  }, []);

  return (
    <section className="counter">
      <p className="counter-info">
        The initial counter value was <strong>{initialCount}</strong>. It{" "}
        <strong>is {initialCountIsPrime ? "a" : "not a"}</strong> prime number.
      </p>
      <p>
        <IconButton icon={MinusIcon} onClick={handleDecrement}>
          Decrement
        </IconButton>
        <CounterOutput value={currentCounter} />
        <IconButton icon={PlusIcon} onClick={handleIncrement}>
          Increment
        </IconButton>
      </p>
      <CounterHistory history={counterChanges} />
    </section>
  );
});

export default Counter;
