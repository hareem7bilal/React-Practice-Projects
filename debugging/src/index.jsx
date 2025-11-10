import ReactDOM from "react-dom/client";

import App from "./App.jsx";
import "./index.css";
import { StrictMode } from "react";

//you can wrap any component in strict mode, not just the root component
//this will help you find potential problems in your application
//Strict mode executes components twice in development mode to help identify side effects

ReactDOM.createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
