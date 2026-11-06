"use client";
import { usePathname } from "next/navigation";
import { localizedPath } from "../lib/routing";
import { useLanguage } from "./language-provider";
export function LanguageLinks(){
  const pathname=usePathname();const {locale,t}=useLanguage();
  return <nav aria-label={t("Language")} className="flex flex-wrap gap-5 text-xs">{([["ar","العربية"],["ur","اردو"],["en","English"]] as const).map(([code,name])=><a key={code} href={localizedPath(pathname,code)} hrefLang={code} lang={code} aria-current={locale===code?"true":undefined} className={locale===code?"text-brand":"hover:text-brand"}>{name}</a>)}</nav>;
}
