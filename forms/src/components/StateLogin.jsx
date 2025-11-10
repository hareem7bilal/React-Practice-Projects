import Input from "./Input";
import { hasMinLength, isEmail, isNotEmpty } from "../util/validation";
import { useInput } from "../hooks/useInput";

export default function Login() {
  // const [enteredEmail, setEnteredEmail] = useState("");
  // const [enteredPassword, setEnteredPassword] = useState("");

  // const [enteredValues, setEnteredValues] = useState({
  //   email: "",
  //   password: "",
  // });

  // const [didEdit, setDidEdit] = useState({
  //   email: false,
  //   password: false,
  // });

  const {
    value: emailValue,
    handleInputChange: handleEmailChange,
    handleInputBlur: handleEmailBlur,
    hasError: emailIsInvalid,
  } = useInput("", (value) => isEmail(value) && isNotEmpty(value));
  const {
    value: passwordValue,
    handleInputChange: handlePasswordChange,
    handleInputBlur: handlePasswordBlur,
    hasError: passwordIsInvalid,
  } = useInput("", (value) => hasMinLength(value, 6));

  // const emailIsInvalid = enteredValues.email !=="" && !enteredValues.email.includes("@"); // validating on every keystroke
  // const emailIsInvalid = didEdit.email && !isEmail(enteredValues.email) && !isNotEmpty(enteredValues.email); // validating upon lost focus
  // const passwordIsInvalid = didEdit.password && !hasMinLength(enteredValues.password, 6); // validating upon lost focus
  // const emailIsInvalid =
  //   didEdit.email && !isEmail(emailValue) && !isNotEmpty(emailValue); // validating upon lost focus
  // const passwordIsInvalid = didEdit.password && !hasMinLength(passwordValue, 6); // validating upon lost focus

  // function handleInputChange(identifier, value) {
  //   setEnteredValues((prevValues) => ({
  //     ...prevValues,
  //     [identifier]: value,
  //   }));

  //   // Resetting focus state whenever the user starts typing again
  //   setDidEdit((prevEdit) => ({
  //     ...prevEdit,
  //     [identifier]: false,
  //   }));
  // }

  // function handleInputBlur(identifier) {
  //   setDidEdit((prevEdit) => ({
  //     ...prevEdit,
  //     [identifier]: true,
  //   }));
  // }

  function handleSubmit(event) {
    // prevents default browser behavior which would be to generate and send HTTP request
    // we get an event object for every event thats being triggered, be it a click, change or submit event
    event.preventDefault();
    // console.log("User email: "+enteredEmail+", User password: "+enteredPassword);

    if(emailIsInvalid || passwordIsInvalid){
      return;
    }
    console.log("Email: "+emailValue+", Password:"+passwordValue);
    // console.log(
    //   "User email: " +
    //     enteredValues.email +
    //     ", User password: " +
    //     enteredValues.password
    // );

    // setEnteredValues({
    //   email: "",
    //   password: "",
    // });
  }

  // function handleEmailChange (event){
  //   setEnteredEmail(event.target.value)
  // }

  // function handlePasswordChange (event){
  //   setEnteredPassword(event.target.value)
  // }

  return (
    // FormActions approach doesnt work with React < 19
    //  If we remove the type on form buttons (keeping default submit) and remove onClick listener,
    //  instead using onSubmit event handler on the form, it will trigger the submit event whenever one of its buttons is clicked.

    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <div className="control-row">
        <Input
          id="email"
          type="email"
          name="email"
          label="Email"
          onChange={handleEmailChange}
          onBlur={handleEmailBlur}
          value={emailValue}
          error={emailIsInvalid && "Please enter a valid email addresss."}
        />
        {/* <div className="control no-margin">
          // htmlFor is the React equivalent for native HTML for attribute 
          // both class and for are reserved names in Javascript and are therefore not set as prop names
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            // value={enteredEmail}
            value={enteredValues.email}
            // onChange={handleEmailChange}
            onChange={(event) => handleInputChange("email", event.target.value)}
            onBlur={() => handleInputBlur("email")}
          />
          <div className="control-error">
            {emailIsInvalid && <p>Please enter a valid email addresss.</p>}
          </div>
        </div> */}

        <Input
          id="password"
          type="password"
          name="password"
          label="Password"
          onChange={handlePasswordChange}
          onBlur={handlePasswordBlur}
          value={passwordValue}
          error={passwordIsInvalid && "Please enter a valid password."}
        />

        {/* <div className="control no-margin">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            // value={enteredPassword}
            value={enteredValues.password}
            // onChange={handlePasswordChange}
            onChange={(event) =>
              handleInputChange("password", event.target.value)
            }
            onBlur={() => handleInputBlur("password")}
          />
        </div> */}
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
