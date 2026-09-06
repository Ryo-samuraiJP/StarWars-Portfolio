import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // The deferred timeline stylesheet is small; keeping it in the main CSS
    // avoids another CDN request when visitors reach that section.
    cssCodeSplit: false,
  },
});
