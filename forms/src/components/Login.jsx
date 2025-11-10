import { useRef, useState } from "react";

export default function Login() {
  const email = useRef();
  const password = useRef();

  const [emailIsInvalid, setEmailIsInvalid] = useState(false);

  function handleSubmit(event) {
    // prevents default browser behavior which would be to generate and send HTTP request
    // we get an event object for every event thats being triggered, be it a click, change or submit event
    event.preventDefault();
    const enteredEmail = email.current.value;
    const enteredPassword = password.current.value;
    console.log(
      "User email: " + enteredEmail + ", User password: " + enteredPassword
    );

    // with refs, can only validate upon form submission
    const emailIsValid = enteredEmail.includes("@");

    if (!emailIsValid) {
      setEmailIsInvalid(true);
      return;
    }

    setEmailIsInvalid(false);
    console.log("Sending HTTP request...");

    // Use with care because typically you should leave it up to React to update the DOM
    // Should not imperatively perform updates as done here
    // email.current.value=""
    // password.current.value=""

    event.target.reset();
  }

  return (
    // FormActions approach doesnt work with React < 19
    //  If we remove the type on form buttons (keeping default submit) and remove onClick listener,
    //  instead using onSubmit event handler on the form, it will trigger the submit event whenever one of its buttons is clicked.

    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <div className="control-row">
        <div className="control no-margin">
          {/* htmlFor is the React equivalent for native HTML for attribute 
          both class and for are reserved names in Javascript and are therefore not set as prop names */}
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" ref={email} />
          <div className="control-error">
            {emailIsInvalid && <p>Please enter a valid email addresss.</p>}
          </div>
        </div>

        <div className="control no-margin">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" ref={password} />
        </div>
      </div>

      <p className="form-actions">
        {/* the default browser behavior for buttons in form elements is that those buttons will submit the form
        the browser automatically generates and sends a HTTP request with the entered form data */}
        <button className="button button-flat">Reset</button>
        {/* if we set the type of button to button instead of the default submit type, clicking on it will not reload the page or submit the form */}
        <button className="button">Login</button>
      </p>
    </form>
  );
}
