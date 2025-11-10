import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { createPortal } from "react-dom";

const Modal = //forwardRef(
  function Modal(
    { open, children, onClose } //,ref
  ) {
    const dialog = useRef();
    //the built-in onClose prop to <dialog> closes modal when pressing the ESC key on the keyboard

    // useImperativeHandle(ref, () => {
    //   return {
    //     open: () => {
    //       dialog.current.showModal();
    //     },
    //     close: () => {
    //       dialog.current.close();
    //     },
    //   };
    // });

    //the dependencies array should include prop/state dependencies that are used inside the effect function
    //basically, any value that causes the component function to execute again
    //refs, and objects/methods built into the browser are not considered dependencies
    useEffect(() => {
      if (open) {
        dialog.current.showModal();
      } else {
        dialog.current.close();
      }
    }, [open]);

    return createPortal(
      <dialog className="modal" ref={dialog} onClose={onClose}>
        {open ? children : null}
      </dialog>,
      document.getElementById("modal")
    );
  };
//);

export default Modal;
