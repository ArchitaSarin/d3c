import React from "react";
import ReactDOM from "react-dom";
import App from "./App"; // Path to your main App component
import "./index.css"; // Import global CSS (optional)

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById("root") // Mounts the App component to <div id="root">
);
