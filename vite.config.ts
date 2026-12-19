import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { contactFormPlugin } from "./vite/contactFormPlugin.ts";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    contactFormPlugin(),
    react(),
    tailwindcss(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
});
