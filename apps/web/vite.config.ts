import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { varlockVitePlugin } from "@varlock/vite-integration";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite-plus";

export default defineConfig({
  run: {
    // Vite Task
    // https://viteplus.dev/config/run
    // https://viteplus.dev/guide/run
    // https://viteplus.dev/guide/cache
    tasks: {
      build: {
        // When deploying, use `vp run build` as the build command, not `vp build`
        command: "cross-env NODE_ENV=production vp build",
        cache: {
          env: ["NITRO_PRESET", "VERCEL", "VERCEL_*", "NETLIFY", "CF_PAGES", "WORKERS_CI"],
          input: [
            { auto: true },
            "!**/.output/**",
            "!**/.vercel/**",
            "!**/.netlify/**",
            "!**/build/**",
            "!**/.wrangler/**",
            "!**/dist/**",
            "!**/*.tsbuildinfo",
            "!**/node_modules/.vite/**",
            "!**/node_modules/.vite-temp/**",
            "!**/node_modules/.nitro/**",
          ],
        },
      },
    },
  },

  server: {
    port: 3000,
  },
  plugins: [
    devtools({
      // https://tanstack.com/devtools/latest/docs/vite-plugin#console-piping
      consolePiping: { enabled: false },
    }),
    // https://varlock.dev/integrations/tanstack-start/
    varlockVitePlugin({
      // https://varlock.dev/integrations/vite/#ssr-code-injection
      ssrInjectMode: "resolved-env",
    }),
    tanstackStart(),
    // https://tanstack.com/start/latest/docs/framework/react/guide/hosting
    nitro(), // configured in nitro.config.ts
    viteReact({ compiler: true }),
    tailwindcss(),
  ],
});
