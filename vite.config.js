import { defineConfig } from "vite";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { injectContent } from "./scripts/inject-content.mjs";

const rootDir = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  plugins: [
    {
      name: "inject-salon-content",
      async buildStart() {
        await injectContent();
      },
      async handleHotUpdate({ file, server }) {
        if (file.replace(/\\/g, "/").endsWith("/src/content.js")) {
          await injectContent();
          server.ws.send({ type: "full-reload" });
          return [];
        }
      },
    },
  ],
  server: {
    host: true,
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(rootDir, "index.html"),
        services: resolve(rootDir, "services.html"),
        lookbook: resolve(rootDir, "lookbook.html"),
        team: resolve(rootDir, "team.html"),
        contact: resolve(rootDir, "contact.html"),
      },
    },
  },
});
