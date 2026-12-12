# Research: OAuth Domain and Legal Pages

## Decision: Use public same-domain routes and link them from the homepage

**Rationale**: Google requires the OAuth homepage to be publicly accessible and to include the product description plus a visible privacy-policy link. Its branding guidance requires the privacy policy to be hosted on the same domain as the homepage and linked in the consent configuration. The current homepage is `https://gastto-frontend.vercel.app/`; the feature proposes `/privacy-policy` and `/terms-of-service` on that host.

**Alternatives considered**: Host legal content on a separate legal-document provider; rejected because Google requires the privacy policy to be within the homepage domain, and the separate host would add another domain to verify.

**Source**: [Google OAuth brand verification requirements](https://developers.google.com/identity/verification/authentication-verification), [Google OAuth app branding help](https://support.google.com/cloud/answer/15549049?hl=en).

## Decision: Treat Vercel hostname ownership as a production release gate

**Rationale**: Google says associated domains must be verified through Search Console and that the authorized domain list should contain the top private domain used in the URLs. Its current branding guidance requires the homepage to be hosted on a verified domain the app owner controls. Vercel documents `*.vercel.app` as an automatically assigned shared deployment domain. The project must confirm that Google accepts and recognizes ownership of `gastto-frontend.vercel.app`; if it cannot, use a custom domain owned by Gastto and put the homepage and both legal pages there before requesting brand verification. Do not configure the parent `vercel.app` domain as if Gastto owns it.

**Alternatives considered**: Assume any public Vercel project hostname is automatically an authorized domain; rejected because Google's ownership requirement makes that assumption unsafe. Stop all page planning until ownership is confirmed; rejected because the pages and their route design remain useful regardless of the eventual verified host.

**Source**: [Google authorized-domain verification](https://developers.google.com/identity/verification/authentication-verification), [Vercel assigned domains](https://vercel.com/docs/domains/working-with-domains).

## Decision: Implement as static App Router pages using the existing Spanish catalog

**Rationale**: The project is a Next.js App Router application with `src/app/page.tsx`, a shared `src/components/landing/site-footer.tsx`, Spanish-only `messages/es.json`, and existing `next-intl` wiring. The installed Next.js 16 guide documents file-system routing with `page.tsx` files inside `app` route folders. Static legal pages need no database or client state. Putting copy in the existing catalog complies with the project constitution's localization policy.

**Alternatives considered**: Add a CMS or database-backed document system; rejected because these two pages are static and there is no content publishing requirement. Hardcode legal copy in JSX; rejected because user-visible copy belongs in translation resources by project policy.

**Source**: Installed Next.js documentation at `node_modules/next/dist/docs/01-app/01-getting-started/03-layouts-and-pages.md`; inspected `src/app/page.tsx`, `src/components/landing/site-footer.tsx`, `src/i18n/config.ts`, `src/i18n/request.ts`, and `messages/es.json`.

## Decision: Require an owner review of factual and legal statements before publication

**Rationale**: Google's policy requires disclosure of how the app accesses, uses, stores, or shares Google user data and limits actual use to what is disclosed. The frontend repository establishes the product promise but does not establish all backend data handling, retention, deletion, contact, or legal jurisdiction facts. Those statements cannot be inferred safely from the frontend alone.

**Alternatives considered**: Publish generic template language or invent retention/contact terms; rejected because Google explicitly disallows template/example policies and inaccurate disclosures undermine verification.

**Source**: [Google privacy-policy requirements](https://support.google.com/cloud/answer/13806988?hl=en), [Google OAuth brand verification requirements](https://developers.google.com/identity/verification/authentication-verification).

## Release dependency: Review the product's in-product privacy notice

Google's current OAuth branding guidance also says in-product privacy notifications must be prominently displayed and kept up to date. The frontend scope in this feature is the marketing site; Gastto's main interaction is a Telegram chatbot outside this repository. Before claiming full OAuth verification readiness, the product owner must confirm where Google authorization is initiated and whether the current user-facing flow presents the required notice. Any chatbot or authorization-flow change belongs to a separately scoped task unless the feature scope is expanded.

**Source**: [Google OAuth app branding help](https://support.google.com/cloud/answer/15549049?hl=en), particularly the Privacy Policy requirements section.

## Source review: Existing Gastto data flows

The related Gastto application code requires PostgreSQL and Redis at startup. PostgreSQL stores account and messaging identity records, conversation state and pending expense messages, OAuth credentials encrypted at rest, spreadsheet configuration, expense records (including the original expense message), and operation logs. Redis is used for queues, cache, and temporary operational state. The Google OAuth adapter requests Google Drive read-only and Google Sheets read/write scopes. Expense undo marks internal records as deleted and creates an audit entry; unlinking a sheet does not necessarily delete all Gastto-held records. The backend has an account-deletion confirmation and worker, gated in production by `ACCOUNT_DELETION_ENABLED=true`. As of 2026-12-12 the owner reports that account deletion is published in production; the copy was checked against the backend source (Settings "Eliminar cuenta" option, `/eliminar_cuenta` command, exact `ELIMINAR MI CUENTA` confirmation within 10 minutes). It has no fixed general retention period for saved expense history. The owner confirmed that Aiven hosts production Redis with a current one-day backup retention setting. The draft discloses Aiven, Fly, and Supabase limits without promising immediate removal from provider-held copies. Owner review of provider settings, support contact, and publication remains required.

**Source paths reviewed** (related Gastto repository): `src/infrastructure/adapters/oauth/GoogleDriveOAuthAdapter.ts`, `src/infrastructure/db/repositories/DrizzleOAuthTokenRepository.ts`, `src/infrastructure/db/repositories/DrizzleUserRepository.ts`, `src/infrastructure/db/repositories/DrizzleExpenseRecordRepository.ts`, and `docs/architecture/data-model.md`.
