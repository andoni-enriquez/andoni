import { notFound } from "next/navigation";
import { locale as rootLocale } from "next/root-params";
import { type AbstractIntlMessages, hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { routing } from "~/lib/i18n/routing";

export default getRequestConfig(async ({ locale: override }) => {
  const locale = override ?? (await rootLocale());
  if (!hasLocale(routing.locales, locale)) notFound();

  return {
    locale,
    messages: (await import(`./${locale}.json`))
      .default as AbstractIntlMessages,
  };
});
