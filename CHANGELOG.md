# Changelog

Entries describe repository changes. A commit date does not establish a production release.

## Unreleased

- Added the MIT License for original application source code, with separate boundaries for branding, logos, photography, proprietary content and third-party assets.

- Replaced internal handoff and creative notes with public release, asset and store management guidance.
- Updated the development dependency tree and scoped two transitive dependency overrides to Prisma configuration 6.19.3.
- Strengthened new password and reset requirements while retaining the previous sign-in rules for existing accounts. Added customer and administrator compatibility tests.
- Added contributor, community and security guidance, issue forms and a pull request checklist.
- Added a Node 22 continuous integration workflow for an isolated SQLite build.
- Replaced business contact values in the environment example with fictional placeholders and expanded local exclusions.
- Reduced information in integration error logs, updated checkout form subscriptions and made the order CSV download a direct link.
- Fixed local admin provisioning under the project’s module format and hid interactive password entry.
- Added configuration and demo-mode tests and aligned the signup browser check with the current label. The checkout test waits for one accessible hero heading before shopping.

## 2026-11-06 · Through 2942901

- Added a scheduled route for releasing stale order reservations and configured its daily schedule.
- Updated catalogue and storefront styling and adjusted the shared password requirement.
- Included product reviews, activity history, CSV tests and separate SQLite and PostgreSQL migration histories.

## 2026-11-04 · Initial repository history

- Established the storefront, administration tools and local development workflow.
