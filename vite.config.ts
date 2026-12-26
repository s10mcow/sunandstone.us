import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import eslintPlugin from "vite-plugin-eslint";
import viteImagemin from "vite-plugin-imagemin";
import svgrPlugin from "vite-plugin-svgr";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig(({ ssrBuild }) => ({
  build: {
    outDir: "dist",
    copyPublicDir: !ssrBuild,
    rollupOptions: {
      ...(!ssrBuild && { input: ["index.html", "county.html"] }),
      output: ssrBuild
        ? { entryFileNames: "[name].mjs" }
        : {
            manualChunks: {
              vendor: ["react", "react-dom"],
              mui: ["@mui/material", "@mui/icons-material"],
            },
          },
    },
    chunkSizeWarningLimit: 1000,
    // Enable CSS code splitting for better performance
    cssCodeSplit: true,
    // Minify CSS
    cssMinify: true,
    // Enable source maps for debugging but optimize for production
    sourcemap: false,
  },
  define: {
    "import.meta.env": {},
  },
  optimizeDeps: {
    esbuildOptions: {
      define: {
        buffer: "globalThis.Buffer",
        global: "globalThis",
      },
    },
  },
  plugins: [
    tsconfigPaths(),
    react({
      jsxImportSource: "@emotion/react",
      babel: {
        plugins: ["@emotion/babel-plugin"],
      },
    }),
    svgrPlugin({ svgrOptions: { icon: true } }),
    eslintPlugin({
      failOnWarning: false,
      failOnError: false,
    }),
    !ssrBuild &&
      viteImagemin({
        gifsicle: { optimizationLevel: 7 },
        mozjpeg: { quality: 85 },
        pngquant: { quality: [0.8, 0.9] },
        webp: { quality: 85 },
      }),
  ],
  server: {
    open: true,
  },
  ssr: {
    // Bundle these, because Node can't load their published files directly.
    noExternal: [/^@mui\//, /^@emotion\//],
  },
  test: {
    environment: "jsdom",
    globals: true,
    exclude: ["**/node_modules/**", "**/dist/**"],
  },
}));
