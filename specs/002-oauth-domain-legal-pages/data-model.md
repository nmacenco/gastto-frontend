# Data Model: OAuth Domain and Legal Pages

This feature adds no persisted or user-generated data. Its design entities are static public resources.

## Public Legal Document

Represents one of the two legal pages presented to users.

| Field | Description | Validation |
|-------|-------------|------------|
| document type | Privacy policy or service terms | Must be one of the two published document types |
| public path | Stable path under the production site origin | HTTPS page; direct access works without authentication |
| title | User-visible Spanish document title | Non-empty and unique between documents |
| effective date | Date the published version takes effect | Visible and supplied by the content owner |
| sections | Ordered headings and body copy | Spanish, readable, factually reviewed, no placeholders or sample-policy text |

## OAuth Public URL Set

Represents the public app-domain values configured in Google OAuth branding.

| Field | Value for initial deployment | Validation |
|-------|------------------------------|------------|
| homepage URL | `https://gastto-frontend.vercel.app/` | Public HTTPS page describing Gastto and linking to the privacy policy |
| privacy policy URL | `https://gastto-frontend.vercel.app/privacy-policy` | Same host as homepage; public, readable, and matches the homepage link |
| terms of service URL | `https://gastto-frontend.vercel.app/terms-of-service` | Public and readable on the same verified domain |
| authorized domain | `gastto-frontend.vercel.app` if Google Search Console ownership verification succeeds | Must be accepted as a verified authorized domain; otherwise replace all three URLs with the Gastto-owned custom domain before production verification |

There are no state transitions or relationships to application records. The legal pages must not display claims until their factual content is approved by the product owner.
