import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import logoIcon from "@/assets/rafi-logo-192.png";

// Favicon / touch icons come from the imported logo so they survive the single-file build.
for (const rel of ["icon", "apple-touch-icon"]) {
  const link = document.createElement("link");
  link.rel = rel;
  link.href = logoIcon;
  document.head.appendChild(link);
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
