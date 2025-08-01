import withNuxt from './.nuxt/eslint.config.mjs';

export default withNuxt({
  ignores: ['app/types/swagger.ts', 'public/js/matter.js'],
})
  .prepend()
  .override('nuxt/typescript/rules', {
    rules: {
      '@stylistic/max-len': ['off', { code: 120 }],
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/ban-types': 'off',
      '@typescript-eslint/unified-signatures': 'off',
      '@stylistic/brace-style': ['error', '1tbs', { allowSingleLine: true }],
      'keyword-spacing': ['error', { before: true, after: true }],
      'block-spacing': ['error', 'always'],
    },
  });
