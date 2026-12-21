import js from "@eslint/js";
import globals from "globals";
import security from "eslint-plugin-security";

export default [
  {
    ignores: [
      "node_modules/**",
      "**/config.js",
      "secure-pipeline-assignment-your-student-id/**"
    ]
  },
  js.configs.recommended,
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "commonjs",
      globals: {
        ...globals.node
      }
    },
    plugins: {
      security
    },
    rules: {
      "no-eval": "error",
      "security/detect-object-injection": "warn"
    }
  }
];
