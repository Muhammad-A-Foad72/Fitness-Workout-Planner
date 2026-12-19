import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: "jsdom",
    include: ["../tests/*.test.{js,jsx}"],
    globals: true,
    alias: {
      "@testing-library": fileURLToPath(new URL("./node_modules/@testing-library", import.meta.url)),
      "react-router-dom": fileURLToPath(new URL("./node_modules/react-router-dom", import.meta.url)),
      react: fileURLToPath(new URL("./node_modules/react", import.meta.url)),
    },
  },
  server: { port: 3481, strictPort: true, fs: { allow: [".", "../backend/data", "../tests"] } },
  preview: { port: 3481, strictPort: true },
});
