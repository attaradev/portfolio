import nextCoreWebVitals from 'eslint-config-next/core-web-vitals'
import nextTypescript from 'eslint-config-next/typescript'
import prettier from 'eslint-config-prettier/flat'
import betterTailwindcss from 'eslint-plugin-better-tailwindcss'
import oxlint from 'eslint-plugin-oxlint'

const config = [
  { ignores: ['.next/**', 'out/**', 'node_modules/**', 'next-env.d.ts'] },
  ...nextCoreWebVitals,
  ...nextTypescript,
  prettier,
  {
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/no-explicit-any': 'warn',
      'react/no-unescaped-entities': 'off',
    },
  },
  // Deprecated APIs (React, Next, Node, our own @deprecated) are errors; needs type information.
  {
    files: ['**/*.{ts,tsx,mts,cts}'],
    languageOptions: { parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname } },
    rules: { '@typescript-eslint/no-deprecated': 'error' },
  },
  // Tailwind classes: canonical, ordered, not deprecated, known and not conflicting.
  {
    files: ['**/*.{ts,tsx}'],
    ...betterTailwindcss.configs.recommended,
    settings: { 'better-tailwindcss': { entryPoint: 'app/globals.css' } },
    rules: {
      ...betterTailwindcss.configs.recommended.rules,
      // Prettier owns formatting: line breaks, and class order via prettier-plugin-tailwindcss.
      'better-tailwindcss/enforce-consistent-line-wrapping': 'off',
      'better-tailwindcss/enforce-consistent-class-order': 'off',
    },
  },
  // oxlint runs first (pnpm lint) and owns every rule it implements; switch those off here so
  // ESLint only runs what oxlint can't: type-aware no-deprecated, better-tailwindcss and the
  // Next.js rules oxlint lacks. Must stay last.
  ...(await oxlint.buildFromConfigFile('./.oxlintrc.json')),
]

export default config
