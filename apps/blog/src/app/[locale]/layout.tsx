import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import { routing } from "~/lib/i18n/routing";
import { WebSiteJsonLd } from "~/lib/structured-data";
import "@andoni/tailwind-config";

const mono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: {
    default: "andoni",
    template: "%s — andoni",
  },
  description:
    "Building with a soul — documenting the process, the thinking, and everything in between.",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Unknown locales (e.g. /favicon.ico) must 404, not render the home page.
export const dynamicParams = false;

export default async function RootLayout(props: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;

  return (
    <html lang={locale} className={mono.variable}>
      <head>
        <WebSiteJsonLd locale={locale} />
      </head>

      <body className="font-mono">
        <main className="max-w-160 px-6 py-8">{props.children}</main>
        <Analytics />
      </body>
    </html>
  );
}
