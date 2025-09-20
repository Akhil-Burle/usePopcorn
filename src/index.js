import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
// import StarRating from "./components/StarRating";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
    {/* Accepts props */}
    {/* <StarRating
      maxRating={5}
      color="red"
      messages={["Terrible", "Bad", "Okay", "Good", "Awesome"]}
    /> */}
    {/* <StarRating maxRating={10} defaultRating={3} /> */}
  </React.StrictMode>
);
