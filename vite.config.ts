import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

// Public address of the site, used for hreflang links and the share image.
// On Vercel it is taken from the deployment automatically; set SITE_URL to override.
const siteUrl =
  process.env["SITE_URL"] ??
  (process.env["VERCEL_PROJECT_PRODUCTION_URL"]
    ? `https://${process.env["VERCEL_PROJECT_PRODUCTION_URL"]}`
    : process.env["VERCEL_URL"]
      ? `https://${process.env["VERCEL_URL"]}`
      : "http://localhost:8080");

export default defineConfig({
  server: { host: true, port: 8080, allowedHosts: true },
  define: { __SITE_URL__: JSON.stringify(siteUrl.replace(/\/$/, "")) },
  plugins: [
    tsConfigPaths(),
    tailwindcss(),
    // src/server.ts wraps the bundled server entry with an SSR error page.
    tanstackStart({ server: { entry: "server" } }),
    // Nitro picks the Vercel preset automatically when the build runs on Vercel.
    nitro(),
    viteReact(),
  ],
});
