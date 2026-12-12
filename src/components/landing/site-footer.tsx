import {useTranslations} from "next-intl";
import Link from "next/link";

export function SiteFooter() {
  const t = useTranslations("Footer");

  return (
    <footer className="border-t border-border-decorative bg-surface-strong text-surface" data-page-region="footer">
      <div className="mx-auto flex max-w-[75rem] flex-col gap-5 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div><strong>{t("productName")}</strong><span className="ml-2 text-border-decorative">{t("tagline")}</span></div>
        <div className="flex flex-col gap-3 sm:items-end">
          <nav aria-label={t("legalNavigation")}>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <li>
                <Link className="underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-surface" href="/privacy-policy">
                  {t("privacyPolicy")}
                </Link>
              </li>
              <li>
                <Link className="underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-surface" href="/terms-of-service">
                  {t("termsOfService")}
                </Link>
              </li>
            </ul>
          </nav>
          <small className="text-sm text-border-decorative">{t("copyright", {year: new Date().getUTCFullYear()})}</small>
        </div>
      </div>
    </footer>
  );
}
