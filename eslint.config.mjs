import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,

  // Existing CommonJS utility scripts.
  {
    files: [
      "scripts/generate-admin-hash.cjs",
      "scripts/seed-data.cjs",
      "scripts/test-contact-event.js",
      "scripts/test-contact-log.js",
    ],
    rules: {
      "@typescript-eslint/no-require-imports": "off",
    },
  },

  // Dynamic server-rendered administrative reports
  // intentionally calculate dates at request time.
  {
    files: [
      "src/app/admin/analytics/page.tsx",
      "src/app/admin/projects/page.tsx",
      "src/app/admin/users/contractors/page.tsx",
      "src/app/admin/users/page.tsx",
    ],
    rules: {
      "react-hooks/purity": "off",
    },
  },

  globalIgnores([
    ".next/**",
    "node_modules/**",
    "app-data/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);
