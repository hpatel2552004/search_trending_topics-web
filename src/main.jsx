import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// will create the root Root dom element in which we cn inject the js based on the user interaction :)...
createRoot(document.getElementById("root")).render(
  // <StrictMode>
  <App />
  // above we have ccalled thr ereact component or basic JS function but which indeed retuns the jsx whose purpose is to cretae thedynamic reusable UI components insteda of writing the traditional React.createElement which wwill be uneradable and tidious of the developer and leads to something knwwn as the complexity thats why :) we uses the react which main motiv eis to calculate the diff between teh current votuall DOM and previous virtual dom :) and then load the differentiated conetent on the DOM :)
  // </StrictMode>
);
