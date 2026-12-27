import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  root: mode === "draft" ? "draft" : ".",
  publicDir: mode === "draft" ? "../public" : "public",
  base: mode === "pages" ? "/react-routing/" : "/",
}));
