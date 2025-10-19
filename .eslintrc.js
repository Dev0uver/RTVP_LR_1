module.exports = {
  root: true,
  env: {
    node: true,
    browser: true,
    es2021: true,
  },
  parser: "vue-eslint-parser",
  parserOptions: {
    ecmaVersion: 12,
    sourceType: "module",
    parser: "@typescript-eslint/parser" 
  },
  plugins: ["vue", "@typescript-eslint"],
  extends: [
    'plugin:vue/vue3-recommended',
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended"
  ],
};