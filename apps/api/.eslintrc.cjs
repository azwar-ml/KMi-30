module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  env: { node: true, es2022: true, jest: true },
  extends: ['eslint:recommended'],
  plugins: ['@typescript-eslint'],
  rules: {
    'no-undef': 'off',
    'no-unused-vars': 'off',
    '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_', caughtErrors: 'none' }],
  },
};
