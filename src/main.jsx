import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

document.documentElement.style.setProperty(
  "--antique-background",
  'url("' + new URL((import.meta.env.BASE_URL || "./") + "images/bg-antique.jpg", document.baseURI).href + '")'
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
