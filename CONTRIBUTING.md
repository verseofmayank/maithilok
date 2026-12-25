# Contributing to Maithilok

Start with a small, reproducible problem. Read the [code of conduct](CODE_OF_CONDUCT.md). Send security and privacy concerns through the [security process](SECURITY.md).

## Before writing code

- Search existing issues. Describe the customer or operator task, the expected result and how to reproduce it with fictional data.
- Discuss changes to checkout, authentication, inventory, database schemas or public APIs with the maintainer before implementation.
- Original application source contributions are accepted under the [MIT License](LICENSE). Branding, logos, photography, illustrations, catalogue copy and other proprietary or third-party assets are excluded and require separate permission. Only offer work you have permission to share.

## Local workflow

1. Follow the [README](README.md) with Node 22 and a new local SQLite database. Keep payment and mail credentials empty.
2. Use a focused branch. Keep generated clients, local notes, databases, exports, screenshots containing personal data and Playwright traces out of commits.
3. Match existing TypeScript and formatting conventions. Keep money in integer paise, calculate totals on the server and preserve the separation of demo and live orders.
4. Add tests for changed behavior. For data model changes, explain the SQLite and PostgreSQL migration impact separately. Do not edit an applied migration.
5. Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`. Follow [browser instructions](docs/TESTING.md) for interface changes.
6. Review `git diff --check`, `git status --short` and the staged diff privately. Report skipped checks and limitations in the pull request.

## Review

Explain the problem, design trade-offs, verification and rollback needs. Use sanitized examples. Keep formatting-only changes separate from business logic. Do not trigger deployments, use production credentials, send real email or process live orders to demonstrate a change.
