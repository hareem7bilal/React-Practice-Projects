import { useEffect } from "react";
import ProgressBar from "./ProgressBar";

const TIMER = 3000;

export default function DeleteConfirmation({ onConfirm, onCancel }) {
  useEffect(() => {
    console.log("TIMER SET!");
    const timer = setTimeout(() => {
      onConfirm();
    }, TIMER);

    return () => {
      console.log("CLEARING TIMER!");
      clearTimeout(timer);
    }; //cleanup function that is executed right before the effect function executes again, or right before component dismounts
    //cleanup function is not executed before the effect function the first time it runs, only before subsequest executions
  }, [onConfirm]); //onConfirm function will be different between render cycles, unless we're using useCallback hook

  return (
    <div id="delete-confirmation">
      <h2>Are you sure?</h2>
      <p>Do you really want to remove this place?</p>
      <div id="confirmation-actions">
        <button onClick={onCancel} className="button-text">
          No
        </button>
        <button onClick={onConfirm} className="button">
          Yes
        </button>
      </div>
      <ProgressBar timer={TIMER} />
    </div>
  );
}
