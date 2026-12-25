# Security and privacy

## Report privately

Use **Security → Report a vulnerability** on GitHub if the repository offers that option. If the button is unavailable, ask [@verseofmayank](https://github.com/verseofmayank) for a private channel. A public contact request should only ask how to reach the maintainer privately. Include no technical or personal details in that request.

Once a private channel is established, include the affected revision, feature, observed impact and a minimal description using fictional records. Do not attach credentials, session cookies, personal information, payment records, environment files or raw logs. Report accidental disclosure promptly without copying the exposed value.

The maintainer reviews reports against the current main branch. There is no published support window, response-time guarantee or bounty. Please coordinate disclosure privately.

## Safe development

- Work with a disposable local SQLite database. Keep live commerce and provider credentials disabled.
- Do not test third-party systems, customer accounts or the public store. Do not send real orders or email.
- Treat database copies, admin exports, application logs, activity records, uploaded files and browser traces as private. Public environment variables are visible to visitors.
- The deployment command includes database migrations and seeding. It is separate from contributor checks.

## Maintainer response

Confirm scope in isolation, restrict access to evidence, assess affected data and coordinate a fix with regression tests. If a real credential was exposed, revoke or rotate it through the owner and review its use. Removing a file from the latest revision does not remove historical copies. Coordinate any history change explicitly and notify affected parties through appropriate channels.

## Account policy

Registration, password changes through reset and administrator creation share the same minimum of 15 Unicode code points. The 72-byte UTF-8 maximum matches the existing bcrypt storage scheme. Spaces and non-ASCII characters are preserved. Blank values and repetitions of a single character are rejected. No mix of character classes is required.

Sign-in uses the previous input bounds for both customer and administrator accounts. This change does not modify hashes, require a password change or end sessions on deployment. Completing a password reset still revokes that account’s sessions. A customer account cannot sign in to the admin console. New admin accounts require the separate provisioning command.

Multi-factor authentication and comprehensive screening against compromised-password lists remain future work. See the OWASP [authentication](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) and [password storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) guidance.

## Dependency maintenance

Use `npm audit` and `npm audit --omit=dev` to check the full and production dependency trees. The lockfile retains Prisma 6.19.3. Two overrides are limited to `@prisma/config@6.19.3` to resolve its affected Effect and deepmerge-ts dependencies. Effect is pinned to 3.22.6 and deepmerge-ts moves from 7.1.5 to 8.0.3. The major-version change can affect how Prisma merges configuration. A clean audit cannot establish compatibility for all configuration inputs. Review both pins before changing Prisma. Prefer an upstream release with compatible fixed dependencies when available.

Before removing an override, check the resolved tree, regenerate both clients in separate disposable projects and run their migrations, seed, tests and builds. Keep the SQLite and PostgreSQL migration directories separate.
