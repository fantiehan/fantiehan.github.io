import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import { newsreaderItalic } from "./scripts/newsreader-italic.mjs";

// All routes need the same body. Discover it alongside the entry script, even
// when the optional opening is skipped. Vite owns the URL and its content hash.
const preloadBody: Plugin = {
  name: "preload-body",
  apply: "build",
  transformIndexHtml(_, { bundle }) {
    const body = Object.values(bundle!).find(
      (file) => file.type === "chunk" && file.facadeModuleId?.endsWith("/src/boot.tsx"),
    );
    if (body) {
      return [{ tag: "link", attrs: { rel: "modulepreload", crossorigin: true, href: "./" + body.fileName } }];
    }
  },
};

export default defineConfig({
  ...newsreaderItalic(),
  base: "./",
  plugins: [react(), tsconfigPaths(), preloadBody],
});
