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
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```
