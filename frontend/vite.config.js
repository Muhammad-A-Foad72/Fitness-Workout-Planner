import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 3481, strictPort: true, fs: { allow: [".", "../backend/data"] } },
  preview: { port: 3481, strictPort: true },
});
