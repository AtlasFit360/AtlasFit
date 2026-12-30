import { defineConfig } from 'vite-plus'

export default defineConfig({
  lint: {
    categories: { correctness: 'error' },
    rules: { eqeqeq: ['error', 'always', { null: 'ignore' }], curly: ['error', 'multi-line'] },
    ignorePatterns: ['**/.svelte-kit/**', '**/dist/**', '**/build/**']
  },
  fmt: {
    singleQuote: true,
    semi: false,
    trailingComma: 'none',
    tabWidth: 2,
    useTabs: false,
    sortPackageJson: false,
    ignorePatterns: ['**/.svelte-kit/**', '**/dist/**', '**/build/**', 'bun.lock']
  }
})
