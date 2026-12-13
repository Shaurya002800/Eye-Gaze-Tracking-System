import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";
const path = (name) => fileURLToPath(new URL(name, import.meta.url));
export default defineConfig({
  root: path("./app"), publicDir: path("./public"),
  server: { host: "127.0.0.1", fs: { strict: true, allow: [path("./app"), path("./public"), path("./node_modules")] } },
  build: { target: "es2022", outDir: path("./dist"), emptyOutDir: true }
});
