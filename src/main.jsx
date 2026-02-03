import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// import has from "@atomicservice/aseweb-sdk";

// has.asWeb.getEnv({
//   callback: (err, res) => {
//     console.log("success: ", res);
//   },
// });

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
