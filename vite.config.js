import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The site is published at https://YOUR-USERNAME.github.io/kodestan/
// so every asset path must start with /kodestan/.
export default defineConfig({
  plugins: [react()],
  base: "/kodestan/",
});
