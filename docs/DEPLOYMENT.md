# Deployment and operational handoff

Use a commercial-use-compatible Node hosting plan or a self-managed Linux server with a licensed provider suitable for business use. A temporary provider subdomain is sufficient. Verify current provider terms before choosing a plan. Review the hosting integration before pushing a branch. A connected host may build automatically.

1. Provision PostgreSQL and persistent upload storage (or implement an S3-compatible adapter). Local `public/uploads` must survive restarts and deployments. Next.js serverless ephemeral filesystems are not suitable for this upload implementation.
2. Rehearse the existing migrations in `prisma/postgresql/migrations/` on a disposable PostgreSQL database using `prisma/postgresql/schema.prisma`. Keep SQLite migration history separate. Generate the Prisma client with the PostgreSQL schema during deployment. Run its migrations against the target; seed only the intended catalogue.
3. Set server-only credentials in the hosting secret store. Never put payment secrets, SMTP passwords or a database URL in `NEXT_PUBLIC_*` variables. Only the site origin, public contact fields and the test checkout UI flag belong in public variables.
4. Use HTTPS and an exact `NEXT_PUBLIC_SITE_URL` matching the canonical origin. POST origin checks require it. Terminate TLS at a trusted proxy and add a tested Content Security Policy compatible with Razorpay if enabling payments.
5. Build after the database is available: `npm run build`. Run the Node server with `npm start` or an equivalent process manager. Configure a health monitor and backups, and restore-test them.
6. Create the owner admin securely. Keep demo/test accounts restricted or remove only known generated test fixtures after backup. Do not use public credentials. Rotate credentials if exposed.
7. Configure signed Razorpay webhooks. Test capture reconciliation, retries, refunds and late callbacks. The daily cleanup in `vercel.json` calls `/api/cron/release-stale` and requires `CRON_SECRET`. The 30-minute age threshold is distinct from the schedule. Confirm the job runs and plan a partial-refund ledger.
8. Add a transactional outbox/retry worker for business-critical emails, an account email-verification flow, durable uploads backed by object storage, and a multi-instance rate-limit policy if scaling across servers. Current database rate limits are durable across restarts; retention cleanup should be scheduled.
9. Review policy drafts, product disclosures and tax/invoice requirements with appropriate business advisers. The configuration gate does not certify regulatory compliance.
10. Re-run automated and manual launch tests using the deployed origin, mobile devices and actual provider test accounts before enabling commerce.

## Before any Git push

Check the Vercel project's connected repository, production branch, preview rules and ignored build step. A connected repository can trigger a build for a review branch as well as the production branch. This repository does not disable [Git deployments](https://vercel.com/docs/project-configuration/git-configuration). For a code-only review, first verify that deployment triggers are disabled for the review branch. A draft pull request alone does not prevent a build.

[vercel.json](../vercel.json) selects the `vercel-build` script in [package.json](../package.json). The same script runs for any environment using that configuration.

1. Generate the PostgreSQL client from `prisma/postgresql/schema.prisma`.
2. Run `prisma migrate deploy` against the configured direct connection (`DATABASE_URL_UNPOOLED`). This applies pending migrations.
3. Run [the seed](../prisma/seed.ts) with the application connection (`DATABASE_URL`). Even with no pending migrations, this can create catalogue and settings records, update default copy and rewrite image paths.
4. Build Next.js. A later build failure or deployment rollback does not reverse earlier database writes.

Keep both preview URLs on a separate disposable database. Verify the environment and branch scopes for both connections, including inherited variables, without copying values into review materials. Keep live payments and mail disconnected. Before any production release, review the target's migration status, expected seed writes and a tested recovery plan with the operator. The ordinary CI workflow runs only against local SQLite.

The local app keeps all money in paise. A quote is re-calculated inside the order transaction. Products and order item descriptions are snapshotted. Demo orders are excluded from revenue and do not decrement stock. Live orders reserve stock atomically. Order exports neutralize spreadsheet formula prefixes. Credentials, password hashes, session hashes and reset tokens are never returned by public account APIs.

Implementation references: [Next.js installation](https://nextjs.org/docs/app/getting-started/installation), [Prisma data sources](https://docs.prisma.io/docs/orm/v6/prisma-schema/overview/data-sources), [Razorpay standard checkout](https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/integration-steps/), and [Razorpay webhook signature validation](https://razorpay.com/docs/webhooks/validate-test/). Recheck current documentation when configuring external providers.
