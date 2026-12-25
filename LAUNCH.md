# Release readiness

This public checklist explains what a reviewer can verify locally. Keep provider settings, approval records, personal contact information and incident procedures in private operator storage.

## Review the change

- Start a fresh local demo using the [README](README.md). Confirm SQLite is the selected database before running setup.
- Run [automated checks](docs/TESTING.md). Verify navigation, keyboard access, product variants, delivery calculations, cart persistence and a simulated checkout on mobile and desktop.
- Confirm demo orders remain labelled and excluded from live sales. Exercise admin changes with fictional records. Keep customer data and raw traces out of issues and releases.
- Review asset permissions, accessible descriptions, food disclosures, delivery rules, availability and policy copy. Illustrative packaging cannot substantiate a product claim.

## Before authorizing a hosted release

Review the separate [deployment notes](docs/DEPLOYMENT.md). In an isolated environment, rehearse database migrations and recovery, verify media persistence, and assess mail delivery and payment reconciliation. Record which provider checks remain outstanding. A successful build alone cannot establish readiness to take orders.

Document user-facing changes and rollback considerations. Obtain explicit authorization before making production changes.
