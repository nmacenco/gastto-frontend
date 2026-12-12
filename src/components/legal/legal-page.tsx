import Link from "next/link";

import {SiteFooter} from "@/components/landing/site-footer";
import {siteConfig} from "@/config/site";

export interface LegalSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
}

interface LegalPageProps {
  readonly title: string;
  readonly effectiveDate: string;
  readonly introduction: string;
  readonly sections: readonly LegalSection[];
  readonly contactHeading: string;
  readonly contactText: string;
  readonly contactLinkLabel: string;
  readonly homeLinkLabel: string;
}

export function LegalPage({
  title,
  effectiveDate,
  introduction,
  sections,
  contactHeading,
  contactText,
  contactLinkLabel,
  homeLinkLabel
}: LegalPageProps) {
  return (
    <>
      <header className="border-b border-border-decorative bg-surface">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <Link className="text-lg font-bold text-text underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand" href="/">
            Gastto
          </Link>
          <Link className="text-sm font-semibold text-brand underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand" href="/">
            {homeLinkLabel}
          </Link>
        </div>
      </header>

      <main className="bg-surface-subtle px-4 py-10 sm:px-6 sm:py-16 lg:px-8" id="main-content">
        <article aria-labelledby="legal-title" className="mx-auto max-w-3xl rounded-feature border border-border-decorative bg-surface p-6 shadow-card sm:p-10">
          <p className="text-sm font-semibold text-brand">Gastto</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-text sm:text-4xl" id="legal-title">{title}</h1>
          <p className="mt-3 text-sm text-text-muted">{effectiveDate}</p>
          <p className="mt-8 text-base leading-8 text-text">{introduction}</p>

          <div className="mt-8 space-y-8">
            {sections.map((section, index) => (
              <section aria-labelledby={`legal-section-${index}`} className="space-y-3" key={section.heading}>
                <h2 className="text-xl font-semibold text-text" id={`legal-section-${index}`}>{section.heading}</h2>
                {section.paragraphs.map((paragraph, index) => (
                  <p className="text-base leading-8 text-text-muted" key={`${section.heading}-${index}`}>{paragraph}</p>
                ))}
              </section>
            ))}
          </div>

          <section aria-labelledby="legal-contact" className="mt-10 border-t border-border-decorative pt-6">
            <h2 className="text-xl font-semibold text-text" id="legal-contact">{contactHeading}</h2>
            <p className="mt-3 text-base leading-8 text-text-muted">
              {contactText}{" "}
              <a className="font-semibold text-brand underline underline-offset-4 hover:text-brand-hover focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand" href={siteConfig.telegramBotUrl}>
                {contactLinkLabel}
              </a>
              .
            </p>
          </section>
        </article>
      </main>

      <SiteFooter />
    </>
  );
}
