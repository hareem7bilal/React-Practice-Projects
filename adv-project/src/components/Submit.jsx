import { useFormStatus } from "react-dom";

export default function Submit() {
  //useFormStatus is used in conjuntion with useActionState, it is used in a child component of a component with a form that uses form actions
  const { pending } = useFormStatus();
  return (
    <p className="actions">
      <button type="submit" disabled={pending}>
        {pending ? "Submitting...": "Submit"}
      </button>
    </p>
  );
}
