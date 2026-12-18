import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "./index.css";
import App from "./App"; // ✅ ① 확장자 빼기

createRoot(document.getElementById("root")!).render( // ✅ ② 끝에 !
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);