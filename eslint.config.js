import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import { defineConfig, globalIgnores } from "eslint/config";

// One parser setup for everything: ES modules, JSX, current syntax.
const parserOptions = {
  ecmaVersion: "latest",
  sourceType: "module",
  ecmaFeatures: { jsx: true },
};

export default defineConfig([
  globalIgnores(["dist", "dist-ssr", "coverage"]),

  // The site itself: browser globals only, so a Node-only API used by mistake
  // (process, __dirname, require) is a lint error instead of a runtime one.
  {
    files: ["src/**/*.{js,jsx}"],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: "latest",
      globals: { ...globals.browser },
      parserOptions,
    },
    rules: {
      "no-unused-vars": ["error", { varsIgnorePattern: "^[A-Z_]|^motion$" }],
    },
  },

  // Build and generator scripts. Node is the host, but scripts/generate-og.js
  // runs snippets inside a headless browser via page.evaluate(), so browser
  // globals are declared here rather than as scattered /* global */ comments.
  {
    files: ["scripts/**/*.js", "*.config.js", "vite.config.js"],
    extends: [js.configs.recommended],
    languageOptions: {
      ecmaVersion: "latest",
      globals: { ...globals.node, ...globals.browser },
      parserOptions,
    },
  },

  // Service worker: its own global set (clients, caches, skipWaiting) plus the
  // browser globals it shares with a normal page, and no React rules.
  {
    files: ["public/sw.js"],
    extends: [js.configs.recommended],
    languageOptions: {
      ecmaVersion: "latest",
      globals: { ...globals.serviceworker, ...globals.browser },
      parserOptions,
    },
  },
]);
