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
`.env.example` explains every setting.
`APP_PORT` sets the port. All three can run at once, each in its own terminal.
Stage and prod serve a finished build, so run the command again to pick up code changes.

App code reads settings only through `src/app/config/runtime-config.js`. `VITE_` values end
up in the browser, so never put secrets in them. Personal overrides go in
`.env.<environment>.local`, which git ignores.

## Structure

```
src/
  app/              start-up and composition
    bootstrap/      main.jsx, and container.js, which connects use cases to APIs
    config/         runtime settings
    constants/      app name, routes, environment names
    layouts/        AppLayout, AuthLayout, DashboardLayout
    pages/          not found, forbidden, session ended, maintenance, error
    providers/      translations, queries, session
    router/         routes, menu, protected-route
  features/         one folder per business feature
    customers/
      domain/           entities, rules, repository contract (plain JS)
      application/      use cases, DTOs
      infrastructure/   API calls, mappers, repositories
      presentation/     pages, components, hooks
      constants/
      index.js          the only file other code may import
  infrastructure/   shared technical services: http, i18n, monitoring, storage
  security/         permissions, CSRF
  shared/           components, hooks, constants and utils with no business meaning
  styles/
tests/              unit, integration, security, e2e
```

ESLint fails on an import that breaks the layers: `domain` depends on nothing outside itself,
`application` only on `domain`, and `presentation` reaches APIs only through
`useDependencies()`. The code says "customers"; the screens say "clients".

## Connecting the BFF

The app runs on built-in sample data and a sample user. To use a real BFF:

1. Set `VITE_USE_SAMPLE_DATA=false` and, for local work, `APP_BFF_TARGET` to its address.
2. Match these to the BFF. They are assumptions until it exists:
   - paths: `customer-api.constants.js`, `auth-api.constants.js`
   - response shapes: `customer.mapper.js`, `domain/entities/session.js`
   - permission codes: `security/permissions.js`
   - CSRF cookie and header names: `security/csrf.js`

Every failed request becomes an `ApiError` with a `kind`. A 401 ends the session in one
place, `AuthProvider`. Queries retry only network and server errors, at most twice.

## Translations

Text lives in `src/infrastructure/i18n/resources/<language>/<feature>.json`. English is bundled;
French and German load when chosen. To add a language, add its folder and list it in
`i18n.config.js`. A test checks that every language has the same keys.
