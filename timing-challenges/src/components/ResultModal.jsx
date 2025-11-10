import { useImperativeHandle, useRef } from "react";
import { createPortal } from "react-dom";

export default function ResultModal({
  ref,
  targetTime,
  remainingTime,
  onReset,
}) {
  const dialog = useRef();
  const userLost = remainingTime <= 0;
  const formattedRemainingTime = (remainingTime / 1000).toFixed(2); //upto 2 dp
  const score = Math.round((remainingTime / (targetTime * 1000)) * 100); //the more the remaining time, the higher the score
  //   const score = Math.round((1 - (remainingTime / (targetTime * 1000))) * 100);

  useImperativeHandle(ref, () => {
    return {
      open() {
        dialog.current.showModal();
      },
    };
  });

  return createPortal(
    <dialog className="result-modal" ref={dialog} onClose={onReset}>
      <h2>You {userLost ? "lost!" : "won!"}</h2>
      {/* conditional rendering */}
      {!userLost && <p>Your Score: {score}</p>}
      <p>
        The target time was{" "}
        <strong>
          {targetTime} second{targetTime > 1 ? "s" : ""}.
        </strong>
      </p>
      <p>
        You stopped the timer with{" "}
        <strong>
          {formattedRemainingTime} second{formattedRemainingTime > 1 ? "s" : ""}
        </strong>{" "}
        left.
      </p>
      <form method="dialog" onSubmit={onReset}>
        <button>Close</button>
      </form>
    </dialog>,
    document.getElementById("modal")
  );
}

// // for older versions of React (below React 19). But works for latest too.
// import {forwardRef, useRef, useImperativeHandle} from 'react';

// const ResultModal = forwardRef(function ResultModal({ result, targetTime }, ref) {

//   const dialog = useRef();

//   useImperativeHandle(ref, () => {
//     return {
//       open() {
//         dialog.current.showModal();
//       },
//     };
//   });

//   return (
//     <dialog className="result-modal" ref={dialog}>
//       <h2>You {result}</h2>
//       <p>
//         The target time was <strong>{targetTime} seconds.</strong>
//       </p>
//       <p>
//         You stopped the timer with <strong>X seconds</strong> left.
//       </p>
//       <form method="dialog">
//         <button>Close</button>
//       </form>
//     </dialog>
//   );
// });

// export default ResultModal;
