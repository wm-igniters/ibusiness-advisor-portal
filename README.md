# iBusiness Adviser Portal

React 19 and Vite, in plain JavaScript.

| Command | Does |
| --- | --- |
| `npm run dev` | Dev server with live reload, http://localhost:4001 |
| `npm run stage` | Build for stage and serve it, http://localhost:4002 |
| `npm run prod` | Build for prod and serve it, http://localhost:4003 |
| `npm run build:stage`, `build:prod` | Build only, to `dist/stage` or `dist/prod` |
| `npm run lint` | ESLint, including the layer rules below |
| `npm test` | Unit tests (Vitest) |

## Environments

Each environment has its own settings file: `.env.dev`, `.env.stage`, `.env.prod`.
`APP_PORT` sets its port. All three can run at once, each in its own terminal.
Stage and prod serve a finished build, so run the command again to pick up code changes.

App code reads settings only through `src/shared/config/env.js`. To add one, such as an
API address, put `VITE_API_URL` in all three files and expose it there. `VITE_` values end
up in the browser, so never put secrets in them. Personal overrides go in
`.env.<environment>.local`, which git ignores.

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
  shared/     code with no business meaning: config, di, lib, styles, ui
```

Imports point inward: `ui` and `infrastructure` depend on `application` and
`domain`, and `domain` depends on nothing. ESLint fails on an import that breaks this.

Components get use cases from `useDependencies()`. `app/container.js` decides which
repository they run on. Today that is `createInMemoryClientRepository`, which holds
sample data. To use an API, write a repository with the same methods and swap it there.
