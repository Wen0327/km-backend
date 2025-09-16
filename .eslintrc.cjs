module.exports = {
    root: true,
    parser: "@typescript-eslint/parser",
    plugins: ["@typescript-eslint", "import"],
    extends: [
      "eslint:recommended",
      "plugin:@typescript-eslint/recommended",
      "plugin:import/recommended",
      "plugin:import/typescript",
      "prettier"
    ],
    env: { node: true, es2021: true },
    parserOptions: { ecmaVersion: "latest", sourceType: "module" },
    rules: { "import/order": ["warn", { "newlines-between": "always" }] }
  };
  