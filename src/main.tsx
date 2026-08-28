import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./i18n";
import "./styles/theme.css";
import { ThemeProvider } from "./theme/ThemeProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <div
        id="app-shell"
        className="relative isolate min-h-screen max-w-screen-xl mx-auto p-8 text-center antialiased"
      >
        <App />
      </div>
    </ThemeProvider>
  </StrictMode>
);
