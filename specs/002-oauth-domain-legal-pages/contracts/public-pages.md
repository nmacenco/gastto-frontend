# Public Pages Contract

## OAuth branding URLs

| Purpose | Initial URL |
|---------|-------------|
| Homepage | `https://gastto-frontend.vercel.app/` |
| Privacy policy | `https://gastto-frontend.vercel.app/privacy-policy` |
| Terms of service | `https://gastto-frontend.vercel.app/terms-of-service` |
| Authorized domain | `gastto-frontend.vercel.app`, only after Google Search Console ownership verification |

The final host for all URLs must be one verified domain controlled by Gastto. If Google does not accept the assigned Vercel domain as verifiable, configure an owned custom domain and update every URL consistently.

## Homepage `/`

- Public over HTTPS and readable without an account.
- Identifies Gastto and accurately describes its expense-tracking service.
- Provides visible, keyboard-operable links to both legal documents.
- The privacy URL linked from the page exactly matches the privacy URL configured in Google OAuth branding.

## Privacy policy `/privacy-policy`

- Public over HTTPS and directly addressable without prior navigation or authentication.
- Spanish title, effective date, and sections covering actual app data, Google data access/use/storage/sharing, retention/deletion process, and contact.
- Discloses only confirmed practices and complies with Google API user-data limitations.

## Terms of service `/terms-of-service`

- Public over HTTPS and directly addressable without prior navigation or authentication.
- Spanish title, effective date, service description, user responsibilities, relevant limitations, and confirmed contact details.

## Failure behavior

- Unknown or misspelled document paths return the normal not-found response, not the homepage or a blank page.
- Legal documents do not require cookies, client-side data fetching, OAuth, or chatbot availability to display their content.
