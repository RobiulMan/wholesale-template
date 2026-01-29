/** ESLint configuration integrating Prettier to avoid rule conflicts */
module.exports = {
  root: true,
  env: {
    browser: true,
    node: true,
    es2021: true,
  },
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 2021,
    sourceType: 'module',
    project: ['./tsconfig.json'],
  },
  plugins: ['@typescript-eslint', 'prettier'],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    // removed 'next/core-web-vitals' to avoid missing peer-config during CI/build
    'plugin:prettier/recommended',
  ],
  rules: {
    // Let Prettier handle formatting issues
    'prettier/prettier': ['error', {}, { usePrettierrc: true }],
    // Project preferences
    '@typescript-eslint/explicit-module-boundary-types': 'off',
    '@typescript-eslint/no-explicit-any': 'warn',
  },
};
