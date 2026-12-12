# Quickstart: OAuth Domain and Legal Pages

## Prerequisites

- Node.js version supported by the repository and pnpm 11.1.2.
- Production deployment available at the final HTTPS hostname.
- The account-deletion backend is published in production (owner-reported 2026-12-12, gated by `ACCOUNT_DELETION_ENABLED=true`). Before submitting to Google, run one end-to-end deletion with a test Telegram account to confirm the flow described in the privacy policy.
- Product owner has confirmed Google data access/use/storage/sharing, retention/deletion process, support contact, and terms content.
- A Google account with the required ownership role on the OAuth Cloud project is able to verify the domain in Search Console.
- The product owner has reviewed whether the Google authorization flow in the Telegram product presents a prominent and current privacy notice; the frontend-only implementation does not change the chatbot.

## Local validation

1. Install dependencies with `pnpm install` if needed.
2. Run `pnpm dev`.
3. Open `/`, `/privacy-policy`, and `/terms-of-service` directly in a private browser session.
4. Confirm the landing page footer links to both legal pages; verify keyboard focus and activation.
5. Confirm each page has Spanish headings, an effective date, readable sections, and no placeholder text.
6. Run `pnpm validate:messages`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, and `pnpm build`.

## Production and Google OAuth validation

1. Deploy the approved content to the production host over HTTPS.
2. Open the homepage and both legal URLs directly from a browser that is not signed in to Gastto.
3. Confirm the privacy link on the homepage is identical to the privacy URL entered in Google Auth Platform.
4. Verify ownership of the correct authorized domain in Google Search Console using an account associated with the Cloud project. Do not assume that `vercel.app` itself is owned by Gastto. If `gastto-frontend.vercel.app` cannot be verified/accepted, bind a Gastto-owned custom domain in Vercel and use it for the homepage and both documents.
5. In Google Auth Platform > Branding, add the verified authorized domain first, then enter the homepage, privacy, and terms URLs.
6. Review and publish the branding in Google. If the requested API scopes require data-access verification, complete that separate review as well.
7. Confirm that the product's in-product privacy notice is prominent and consistent with the published policy before claiming full OAuth readiness.

## Expected outcome

- All three URLs return the correct public page over HTTPS.
- No sign-in, OAuth consent, or chatbot availability is needed to read legal documents.
- The homepage visibly links to both legal pages and its product description matches the reviewed privacy disclosures.
- Google Auth Platform accepts the verified authorized domain and the three matching URLs; a successful site deploy alone does not establish Google's domain verification or app approval.
- The relevant product flow has a reviewed in-product privacy notice consistent with the public policy.
