import type {Metadata} from "next";
import {getTranslations} from "next-intl/server";

import {LegalPage} from "@/components/legal/legal-page";
import {toLegalSections} from "@/components/legal/legal-sections";
import messages from "../../../messages/es.json";
import {siteConfig} from "@/config/site";
import {defaultLocale} from "@/i18n/config";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations({locale: defaultLocale, namespace: "TermsOfService"});
  const canonical = `${siteConfig.canonicalSiteUrl}/terms-of-service`;

  return {
    title: t("title"),
    description: t("description"),
    alternates: {canonical},
    openGraph: {
      type: "website",
      locale: "es_ES",
      url: canonical,
      siteName: siteConfig.productName,
      title: t("title"),
      description: t("description")
    }
  };
}

export default async function TermsOfServicePage() {
  const t = await getTranslations({locale: defaultLocale, namespace: "TermsOfService"});

  return (
    <LegalPage
      contactHeading={t("contactHeading")}
      contactLinkLabel={t("contactLinkLabel")}
      contactText={t("contactText")}
      effectiveDate={t("effectiveDate")}
      homeLinkLabel={t("homeLinkLabel")}
      introduction={t("introduction")}
      sections={toLegalSections(messages.TermsOfService.sections)}
      title={t("title")}
    />
  );
}
