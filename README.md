# iBusiness Adviser Portal

React 19 and Vite, in plain JavaScript.

| Command | Does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Build to `dist` |
| `npm run lint` | ESLint, including the layer rules below |
| `npm test` | Unit tests (Vitest) |

## Structure

```
src/
  app/        composition root: container, providers, router, page shell
  features/   one folder per business feature
    clients/
      domain/          entities, business rules, repository contract (plain JS)
      application/     use cases
      infrastructure/  repository implementations
      ui/              pages, components, hooks
      routes.jsx
      index.js         the only file other code may import
  shared/     code with no business meaning: di, lib, styles, ui
```

Imports point inward: `ui` and `infrastructure` depend on `application` and
`domain`, and `domain` depends on nothing. ESLint fails on an import that breaks this.

Components get use cases from `useDependencies()`. `app/container.js` decides which
repository they run on. Today that is `createInMemoryClientRepository`, which holds
sample data. To use an API, write a repository with the same methods and swap it there.
