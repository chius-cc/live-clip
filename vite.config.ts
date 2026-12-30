import { cloudflare } from "@cloudflare/vite-plugin";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), cloudflare()],
  resolve: {
    alias: [
      // monaco-editor >= 0.55 dropped the esm/vs subpath from its exports
      // map; y-monaco still imports monaco-editor/esm/vs/editor/editor.api.js
      {
        find: /^monaco-editor\/esm\/vs\/(.*)$/,
        replacement: "monaco-editor/$1",
      },
    ],
  },
});
