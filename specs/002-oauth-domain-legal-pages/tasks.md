# Tasks: OAuth Domain and Legal Pages

**Input**: Design documents from `specs/002-oauth-domain-legal-pages/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/`, `quickstart.md`

**Tests**: No test implementation tasks are included because the feature request did not explicitly request tests. Existing verification commands are listed in `quickstart.md`.

## Phase 1: Setup

**Purpose**: Confirm existing app structure and make no unnecessary project setup changes.

- [x] T001 Confirm existing App Router, Spanish message catalog, and footer locations in `src/app/`, `messages/es.json`, and `src/components/landing/site-footer.tsx`

---

## Phase 2: Foundational

**Purpose**: Provide one consistent accessible page structure for both legal documents.

- [x] T002 [P] Create a reusable semantic legal-document presentation in `src/components/legal/legal-page.tsx`

---

## Phase 3: User Story 1 - Review Gastto Before Authorizing (Priority: P1) 🎯 MVP

**Goal**: Let an unauthenticated visitor understand Gastto and open its public privacy and service-terms documents.

**Independent Test**: Open the homepage, follow each footer link, then open both legal routes directly in a private browser session and confirm the documents render without sign-in.

### Implementation for User Story 1

- [x] T003 [US1] Add a Spanish privacy-policy draft based on reviewed data flows and flag owner-review facts in `messages/es.json`
- [x] T004 [US1] Add a public privacy policy route using the shared legal presentation in `src/app/privacy-policy/page.tsx`
- [x] T005 [US1] Add Spanish service-terms draft content in `messages/es.json`
- [x] T006 [US1] Add a public service-terms route using the shared legal presentation in `src/app/terms-of-service/page.tsx`
- [x] T007 [US1] Add visible, keyboard-operable legal document links to the existing footer in `src/components/landing/site-footer.tsx` and localized labels in `messages/es.json`

**Checkpoint**: Both direct routes render the approved Spanish documents, and the homepage links to them.

---

## Phase 4: User Story 2 - Prepare OAuth Production Branding (Priority: P1)

**Goal**: Keep the homepage, privacy, and terms URLs aligned with the OAuth branding values and document the external domain-verification steps.

**Independent Test**: Confirm the documented homepage and legal URLs return the corresponding public pages, the homepage privacy link exactly matches the consent-screen value, and the authorized domain is verified before production branding is submitted.

### Implementation for User Story 2

- [x] T008 [US2] Set the canonical public site URL to `https://gastto-frontend.vercel.app` in `.env.example` while preserving the existing Telegram placeholder
- [x] T009 [US2] Confirm the implementation routes match the public URL contract in `specs/002-oauth-domain-legal-pages/contracts/public-pages.md`
- [ ] T010 [US2] Record final Google Auth Platform values and the Search Console ownership result in `specs/002-oauth-domain-legal-pages/quickstart.md`

**Checkpoint**: The published website and external OAuth branding use matching HTTPS URLs on a domain verified by Google.

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Keep documentation and localized public content consistent for release.

- [x] T011 [P] Update the feature contract and data-model notes in `specs/002-oauth-domain-legal-pages/contracts/public-pages.md` and `specs/002-oauth-domain-legal-pages/data-model.md` to match final routes and content ownership
- [ ] T012 Follow the applicable local and production validation steps in `specs/002-oauth-domain-legal-pages/quickstart.md`

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies.
- **Foundational (Phase 2)**: Depends on Setup; blocks both story phases because both pages use the shared presentation.
- **User Story 1 (Phase 3)**: Depends on T002; delivers the independently useful public legal pages and homepage links.
- **User Story 2 (Phase 4)**: Can be prepared after the route paths are known; final Google verification depends on the production deployment and account ownership.
- **Polish (Phase 5)**: Depends on the public pages and final production hostname.

### User Story Dependencies

- **US1 (P1)**: Depends on the shared legal-page presentation. It can be delivered independently of the external Google Console configuration.
- **US2 (P1)**: Depends on the URLs established by US1 and external access to Google Search Console and Google Auth Platform.

### Parallel Opportunities

- T003 and T005 can be prepared independently in concept, but both edit `messages/es.json` and should be applied sequentially to avoid conflicts.
- T004 and T006 use the same presentation component and can be implemented after T002; separate route files are independent.
- T009 and T010 touch separate documentation files and can proceed independently once routes and host are settled.

## Implementation Strategy

### MVP First (User Story 1)

1. Confirm project structure and implement the shared legal page component.
2. Add owner-reviewed privacy and terms content, public routes, and footer links.
3. Confirm the routes are public and the homepage exposes both links.

### Incremental Delivery

1. Complete US1 and deploy the public legal pages.
2. Complete US2 by aligning the canonical host and external Google branding after domain ownership is verified.
3. Finish documentation and release checks. A site deployment alone does not complete Google domain ownership or OAuth brand verification.

## Notes

- Every task uses the required checkbox, sequential task ID, optional parallel marker, optional story label, and exact file path.
- Do not publish privacy claims until actual Google-data practices, retention/deletion process, and contact details have been confirmed by the product owner.
- T010 and final Google branding are external release steps; they require the user's Google Cloud/Search Console account and cannot be completed from this repository alone.
- T012 remains open because the user requested implementation but did not request test or release validation execution.
