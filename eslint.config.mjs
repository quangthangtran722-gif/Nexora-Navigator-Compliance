import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Skill/agent tooling cài từ bên ngoài, không phải code app
    ".claude/**",
    ".agents/**",
    ".codex/**",
    // Tài liệu pitch (HTML/JS tĩnh), không phải code app
    "docs/pitch/**",
  ]),
]);

export default eslintConfig;
