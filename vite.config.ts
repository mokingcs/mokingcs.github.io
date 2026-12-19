import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" lets the built site work on GitHub Pages, a subfolder, or your own server.
export default defineConfig({ base: "./", plugins: [react()] });
