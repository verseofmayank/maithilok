# Maithilok · मैथिल लोक

Maithilok is a storefront and order-management application for a food brand from Darbhanga, Bihar. It pairs a customer shopping flow with tools to manage products, shipping, enquiries and fulfilment. The sample catalogue includes cow and buffalo ghee. Upcoming products can be displayed without making them purchasable.

[Public storefront](https://maithilok.vercel.app/) · [Local testing](docs/TESTING.md) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md)

The local demo works without a payment account, email service or hosted database. A reachable public website does not establish whether payments are enabled, what inventory exists or how many orders have been processed.

## What works

| Area | Implemented behavior |
| --- | --- |
| Storefront | Category navigation, search, sorting, variant galleries, wishlist, persistent bag, responsive pages and metadata |
| Checkout | Guest and account orders, server-side totals in integer paise, coupons, delivery rules and demo confirmation |
| Accounts | Registration, sign-in, password reset, saved addresses, order history and private order tracking |
| Operations | Catalogue and stock editing, order status, shipping and courier details, CSV exports, enquiries and activity records |
| Reviews | Eligibility based on paid, delivered live purchases, with moderation before public display |
| Integrations | Razorpay order creation and verification, signed payment events, optional Gmail or SMTP mail and scheduled reservation cleanup |

Demo orders carry `DEMO_SIMULATED` payment status. They do not take payment, decrement live inventory or count as live sales. Seeded stock and prices are fixtures. Live checkout has a separate readiness check for site configuration, shipping, gateway configuration, store approvals and product disclosures. These checks do not certify commercial readiness.

## Run a local demo

Use an up-to-date Node.js 22.x release, npm and a recent browser. Start in a fresh clone with no inherited database or provider settings. Run the following commands in a POSIX shell.

```bash
git clone https://github.com/verseofmayank/maithilok.git
cd maithilok
cp -n .env.example .env
npm ci
npm run setup
npm run dev
```

Open [localhost on port 3100](http://localhost:3100/). The dev and start scripts listen on all interfaces. Use a private development machine or run `npx next dev --hostname 127.0.0.1 --port 3100` for loopback only.

**Check the database target before setup or tests.** The sample URL selects `prisma/dev.db`. Setup generates the SQLite client, applies migrations and writes seed data. It can update catalogue copy and image paths. Never run it or the test suite against a shared store. Keep existing local environment files intact.

### Account passwords

New registrations, reset passwords and new administrator accounts require at least 15 Unicode code points and at most 72 UTF-8 bytes. The byte limit prevents silent truncation by the existing bcrypt implementation. Use a unique passphrase or a password manager. Sign-in still accepts previously valid passwords, including shorter ones. No automatic password migration is required.

### Optional local admin

Run `npm run admin:create` against a disposable database and visit [admin sign-in](http://localhost:3100/admin/login). The script creates a new account and refuses to overwrite an existing one. There is no seeded administrator password. Use a private interactive terminal. The password prompt hides input when both streams are terminals. Use a unique password and avoid recording it in command history.

## Architecture

```mermaid
flowchart LR
    Shop[Storefront] --> App[Next.js App Router]
    Admin[Admin console] --> App
    App --> Routes[Node route handlers]
    Routes --> Rules[Validation, sessions and commerce rules]
    Rules --> DB[Prisma]
    DB --> SQLite[Local SQLite]
    DB --> PG[Hosted PostgreSQL]
    Routes --> Mail[Optional Gmail or SMTP]
    Routes --> Pay[Razorpay]
    Pay --> Webhook[Signed webhook]
    Webhook --> Rules
    Cron[Scheduled cleanup] --> Rules
```

- **Application** uses Next.js 16, React 19, TypeScript, Tailwind CSS, Radix Dialog, Motion, Lucide, React Hook Form and Zod.
- **Data** uses Prisma 6. SQLite migrations live in `prisma/migrations/`. PostgreSQL has its own schema and migration history in `prisma/postgresql/`.
- **Server** routes live under `app/api/`. The catch-all route handles store and admin requests. Payment notifications and scheduled cleanup have dedicated routes. Shared logic lives in `lib/`.
- **Testing** uses the Node test runner with tsx and Playwright for browser workflows.

### Payment and deployment boundaries

Prices are recalculated on the server. Live orders reserve inventory. The payment workflow checks gateway details and signed events. Full processed refunds update the order. A partial-refund ledger and end-to-end provider testing remain outstanding.

The Vercel build command generates a PostgreSQL client, applies migrations, runs the seed and builds Next.js. **Do not run `npm run vercel-build` for local verification.** The ordinary build command skips those deployment operations. Local admin uploads require persistent storage and are disabled on Vercel. See the [store management guide](docs/OWNER-GUIDE.md), [asset guidance](docs/ASSETS.md), [deployment notes](docs/DEPLOYMENT.md) and [release checklist](LAUNCH.md).

## Environment reference

Start from [.env.example](.env.example). Next.js can include `NEXT_PUBLIC_*` values in browser code. Keep all connection strings, credentials and private contact details out of that namespace.

| Variables | Use |
| --- | --- |
| `DATABASE_URL` | SQLite file for local work or pooled PostgreSQL URL for the hosted schema |
| `DATABASE_URL_UNPOOLED` | Direct PostgreSQL URL for migration operations |
| `NEXT_PUBLIC_SITE_URL`, `ALLOWED_ORIGINS` | Canonical origin and optional comma-separated additional origins. Use HTTPS for hosted sessions. |
| `NEXT_PUBLIC_CONTACT_PHONE`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_ADDRESS_LINE1`, `NEXT_PUBLIC_ADDRESS_PIN` | Public business contact fields. The template uses fictitious values. |
| `LIVE_COMMERCE_ENABLED`, `NEXT_PUBLIC_ALLOW_TEST_CHECKOUT` | Live-commerce switch and optional demo choice when live checkout is ready. Keep both false locally. |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` | Gateway configuration for the operator. Leave blank for demo work. |
| `GMAIL_USER`, `GMAIL_APP_PASSWORD` | Optional Gmail transport, preferred when both values exist |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM` | Alternative mail transport and sender |
| `OWNER_NOTIFY_EMAIL` | Optional operator notification recipient. Defaults to the store contact. |
| `ALLOW_LOCAL_RESET_PREVIEW` | Development-only reset preview. Leave false in shared environments. |
| `CRON_SECRET` | Server-only authorization for scheduled cleanup |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Optional private process inputs for the one-time admin command |

The hosting platform supplies `VERCEL` and `VERCEL_URL` where applicable. Framework commands manage `NODE_ENV`. No production credentials belong in CI.

## Verify changes

Run setup once against an isolated SQLite database, then run the following checks.

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

For browser checks, stop the dev server, start `npm start`, and run `npm run test:browser` from another terminal in the same environment. The suite writes QA records. See [testing](docs/TESTING.md) for browser requirements and cleanup.

## Roadmap

These are proposed next steps. They have no release dates.

1. Track upstream Prisma configuration dependencies, evaluate multi-factor authentication for administrators and define retention for activity data.
2. Automate PostgreSQL checks and rehearse recovery from backup. Exercise payment events and mail with isolated provider accounts.
3. Add durable media storage, delivery retries and a partial-refund ledger. Extend accessibility and browser regression checks.

## Maintenance and contributions

**Mayank Kumar Karn** ([@verseofmayank](https://github.com/verseofmayank)) maintains Maithilok. The maintainer reviews application changes, schema migrations, release readiness and reports about security or privacy. See the [contribution guide](CONTRIBUTING.md), [code of conduct](CODE_OF_CONDUCT.md), [security policy](SECURITY.md) and [change history](CHANGELOG.md).

## Licensing and assets

Original Maithilok application source code is released under the [MIT License](LICENSE), Copyright 2026 Mayank Kumar Karn. This license applies to the original application source code only.

Branding, logos, wordmarks, packaging, product photography, illustrations, catalogue copy and other proprietary content are not licensed under MIT and remain all rights reserved unless separate permission is granted, including when embedded in code or fixtures. No permission is granted to use customer information, transaction records or private operating data. Third-party code, fonts and media retain their own terms. See the [asset guide](docs/ASSETS.md) and [Manrope font license](public/fonts/OFL-Manrope.txt).
