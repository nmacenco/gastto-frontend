# Implementation Plan: OAuth Domain and Legal Pages

**Branch**: `main` (feature slug: `002-oauth-domain-legal-pages`) | **Date**: 2026-11-16 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/002-oauth-domain-legal-pages/spec.md`

## Summary

Publish Spanish privacy and service-terms pages at stable public routes, link both from the existing landing-page footer, and document the exact home and legal URLs for Google OAuth branding. Use the existing Next.js App Router, shared site layout conventions, and Spanish message catalog. Before submitting for Google branding verification, confirm that the configured domain is verifiable in Search Console; Google requires domain ownership verification and its current guidance describes verifying the top private domain. If the assigned Vercel hostname cannot meet that requirement, a domain Gastto controls is a launch prerequisite.

## Technical Context

**Language/Version**: TypeScript 5.9, React 19.2, Node.js runtime as provisioned by the deployment platform

**Primary Dependencies**: Next.js 16.3.3 App Router, next-intl 4.13.4, Tailwind CSS 4.3

**Storage**: None for this feature; legal content is static and public

**Testing**: Existing Vitest component/unit tests and Playwright end-to-end tests; validate route responses, direct navigation, footer links, and message catalog integrity

**Target Platform**: Public HTTPS website deployed on Vercel; mobile and desktop browsers, including in-app browsers used to open Google consent links

**Project Type**: Next.js web application

**Performance Goals**: Legal pages render readable primary content on initial response without requiring client-side data fetches; direct route navigation succeeds under a normal connection

**Constraints**: Spanish is the only configured locale; all visible copy belongs in translation resources. Legal claims must match verified product and data practices. OAuth brand/domain settings and domain ownership verification happen in Google Cloud/Search Console, outside this repository. Do not represent the Vercel hostname as verified until Google confirms ownership.

**Scale/Scope**: Two static legal pages and two landing-page footer links; no database, account, OAuth-flow, or chatbot changes

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **I. User-Centered and Accessible**: Pass. Pages and links have direct user value, semantic headings, keyboard-accessible links, visible focus, and responsive reading layout.
- **II. Cohesive Components**: Pass. Keep the shared legal-page presentation focused and reuse it for the two documents; do not move legal-specific behavior into global layout components.
- **III. Explicit State and Contracts**: Pass. This feature has no mutable or remote state. Public routes and consent URLs are documented as an external contract.
- **IV. Verification Is Required**: Pass with planned route/render tests, footer navigation coverage, message validation, and production URL checks. Do not treat running tests as part of this planning command.
- **V. Simplicity and Measured Quality**: Pass. Static content and existing routing/i18n dependencies are sufficient; no new dependencies or storage are needed.
- **VI. Documentation Tracks Delivery**: Pass. Update the feature contract and document domain verification and Google Console values in the feature quickstart.
- **Engineering constraints**: Pass. Source identifiers and routes use English; user-facing copy is localized in Spanish messages. No secrets or privileged authorization code are added.

## Project Structure

### Documentation (this feature)

```text
specs/002-oauth-domain-legal-pages/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── public-pages.md
└── tasks.md             # Created in Phase 2 by $speckit-tasks
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── page.tsx                         # Existing public homepage
│   ├── privacy-policy/page.tsx          # Public privacy document route
│   └── terms-of-service/page.tsx        # Public service terms route
├── components/
│   ├── landing/site-footer.tsx          # Add visible links to both documents
│   └── legal/legal-page.tsx             # Shared semantic document presentation
└── config/
    └── site.ts                          # Existing canonical origin source
messages/
└── es.json                               # Spanish page content and link labels
src/test/
├── legal-pages.test.tsx                 # Route/content and footer link coverage
└── ...                                  # Existing tests
```

**Structure Decision**: Extend the existing single Next.js app under `src/app`, put static legal copy in the existing `messages/es.json` catalog, and use a small shared legal-page component for common title/date/section layout. The repository currently has one locale and one landing-page footer; there is no backend or persistence boundary for this feature.

## Complexity Tracking

No constitution violations or additional architectural complexity are planned.
