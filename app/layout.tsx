import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { ThemeScript } from "../components/theme-script";
import { LanguageProvider } from "../components/language-provider";
import { isLocale, translate } from "../lib/translations";
import { isIndexable, siteOrigin } from "../lib/seo";

export const metadata:Metadata={
  metadataBase:new URL(siteOrigin),
  robots:{index:isIndexable,follow:isIndexable},
  ...(process.env.GOOGLE_SITE_VERIFICATION?{verification:{google:process.env.GOOGLE_SITE_VERIFICATION}}:{})
};
export default async function RootLayout({children}:Readonly<{children:React.ReactNode}>){
  const value=(await headers()).get("x-zain-locale");
  const locale=isLocale(value)?value:"ar";
  return <html lang={locale} dir={locale==="en"?"ltr":"rtl"} suppressHydrationWarning><body><ThemeScript/><LanguageProvider initialLocale={locale}><a href="#main-content" className="skip-link">{translate("Skip to content",locale)}</a><SiteHeader/><main id="main-content" tabIndex={-1}>{children}</main><SiteFooter/></LanguageProvider></body></html>;
}
