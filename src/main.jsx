import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { registerServiceWorker } from "./utils/pwa";
import { disableCopyPaste } from "./utils/disableCopyPaste";

registerServiceWorker();
disableCopyPaste();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
