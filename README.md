# Try Tsx

Trying [TypeScript Execute (tsx)](https://tsx.is/): The easiest way to run TypeScript in Node.js

Also using minimal TypeScript configuration with path aliases!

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
import * as yargs from 'yargs';
import yargs = require('yargs');
const yargs = require('yargs');

// ✅
import yargs from 'yargs';
```

Reference: <https://www.typescriptlang.org/tsconfig/#esModuleInterop>

**with `noEmitOnError: true`**

To ensure the build fails on TypeScript compilation errors
