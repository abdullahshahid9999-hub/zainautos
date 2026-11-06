"use client";
import { useLanguage } from "./language-provider";
import { isLocale } from "../lib/translations";
export function LanguageSwitcher(){
  const {locale,setLocale,t}=useLanguage();
  return <select value={locale} aria-label={t("Language")} dir="ltr" className="language-control focus-ring" onChange={event=>{if(isLocale(event.target.value))setLocale(event.target.value);}}><option value="ar" lang="ar">العربية</option><option value="ur" lang="ur">اردو</option><option value="en" lang="en">English</option></select>;
}
