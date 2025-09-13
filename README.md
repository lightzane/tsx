# Try Tsx

Trying [TypeScript Execute (tsx)](https://tsx.is/): The easiest way to run TypeScript in Node.js

Also using minimal TypeScript configuration with path aliases!

Learning about [Rollup](https://rollupjs.org/).

## How this project was created

1. Initialize `nodejs` from blank folder

```bash
npm init -y
```

2. Install dev dependencies

```
pnpm add -D typescript tsx @types/node nodemon
```

3. Update `package.json`

```json
{
  "scripts": {
    "start": "tsx src/index.ts",
    "dev": "nodemon --exec tsx src/index.ts --watch src --ext ts,json,graphql"
  }
}
```

4. Create `tsconfig.json`

```json
{
  "compilerOptions": {
    "esModuleInterop": true,
    "noEmitOnError": true,
    "removeComments": true,
    "resolveJsonModule": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

**with `esModuleInterop: true`**

Enables as to write synthethic default imports, for example:

```ts
// ❌
import * as yargs from 'yargs'
import yargs = require('yargs')
const yargs = require('yargs')

// ✅
import yargs from 'yargs'
```

Reference: <https://www.typescriptlang.org/tsconfig/#esModuleInterop>

**with `noEmitOnError: true`**

To ensure the build fails on TypeScript compilation errors

5. Install Rollup and dependencies

```bash
pnpm add -D rollup @rollup/plugin-typescript tslib
```

> [!NOTE]
> Both `typescript` and `tslib` are peer dependencies of this plugin that need to be installed separately.

Reference: <https://github.com/rollup/plugins/tree/master/packages/typescript#install>

6. Add rollup configuration

```mjs
// rollup.config.mjs

import typescript from '@rollup/plugin-typescript'
import { defineConfig } from 'rollup'

export default defineConfig({
  plugins: [typescript()],
  input: 'src/index.ts',
  output: {
    file: 'dist/index.js',
    format: 'cjs',
  },
})
```

7. Update `package.json`

```json
{
  "scripts": {
    "build": "rollup --config rollup.config.mjs",
    "preview": "node dist/index.js"
  }
}
```

7. Install code quality tools

Install [`husky`](https://typicode.github.io/husky/) (for Git hooks), [`prettier`](https://prettier.io/) (for code formatting), and [`lint-staged`](https://github.com/lint-staged/lint-staged) (to run linters on staged files) as dev dependencies

```bash
pnpm add -D husky prettier lint-staged
```

8. `husky init` recommended

```bash
npx husky init
```

9. Add the following to `package.json`

```json
{
  "lint-staged": {
    "**/*": "prettier --write --ignore-unknown"
  }
}
```

(Optional) Create prettier configuration. (see [`.prettierrc`](./.prettierrc))

10. Create / update `.husky/pre-commit`

```bash
# .husky/pre-commit

npx lint-staged
# pnpm test
pnpm build
```
