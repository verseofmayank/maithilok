# Testing

Use Node 22 and `npm ci`. Copy `.env.example` to a new local `.env` and confirm the shell and environment files select a disposable SQLite file. Run `npm run setup` before tests. Use the demo database only, never a live customer database.

- `npm run lint`: Next.js and TypeScript lint rules.
- `npm run typecheck`: strict TypeScript compilation checks.
- `npm test`: exact seeded prices, paise arithmetic, invalid addresses and quantities, aggregate quantity validation, unavailable variants, future-product restrictions and live launch blocking.
- `npm run test:browser`: Playwright against an already running `http://localhost:3100`. Uses the installed `/usr/bin/chromium`; change `executablePath` for another environment. Covers desktop/tablet/mobile layouts, product variants, persistence, demo checkout and confirmation, enquiries, account creation, saved addresses, wishlist, unauthorized admin access, admin catalogue updates, request-origin rejection, price tampering and all public routes.

Browser tests create clearly named QA accounts, enquiries and demo orders. These remain identifiable local demo records, not real sales. The test admin is demoted and its sessions revoked after the edit test. Use a separate dedicated database for repeatable CI runs. The product-edit check restores its previous description.

Screenshots, failure traces and HTML report are saved inside the project (`test-results/`, `playwright-report/`). Treat all screenshots, traces, reports and generated test records as private. They may contain form input or session information.

## Continuous integration

The repository workflow uses a fresh SQLite database, Node 22, the lockfile, lint, type checking, Node tests and `npm run build`. It has read-only repository access. It does not start a hosted deployment, run the browser suite or provision an admin account. Provider credentials are unnecessary.

## Manual verification

Check keyboard navigation and focus in both drawers; 200% zoom; reduced-motion wordmark; image upload and replacement; configured SMTP delivery; stock changes and zero-stock error; coupon expiry and shipping boundary conditions; real gateway test-mode capture/webhook/reconciliation; deployment backup restoration. External-service checks cannot be claimed until credentials and test accounts are provided.

## Account compatibility

The Node tests check the boundary for new passwords, Unicode byte counts, whitespace and the existing sign-in schema. Browser tests cover signup and reset guidance, plus existing customer and admin logins with synthetic legacy fixtures. Use only a disposable local database. Test passwords are generated in memory.

## Database maintenance

Use separate disposable directories for each provider. The client generated for a schema replaces the generated client in that installation. For SQLite use the README setup. For PostgreSQL provision a fresh isolated database, supply its direct and pooled URLs privately and verify they point at that database. Never source production settings. With provider credentials disconnected and live commerce disabled, run the following from the PostgreSQL copy.

```bash
npx prisma validate --schema prisma/postgresql/schema.prisma
npx prisma generate --schema prisma/postgresql/schema.prisma
npx prisma migrate deploy --schema prisma/postgresql/schema.prisma
npx prisma migrate status --schema prisma/postgresql/schema.prisma
npm run db:seed:pg
npm run typecheck
npm test
npm run build
```

The build checks rendering with the selected client. It cannot confirm the configuration of a hosted database, pooler, payment service or mail provider.
