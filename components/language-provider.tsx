"use client";
import { createContext,useContext,useEffect,type ReactNode } from "react";
import { usePathname,useRouter } from "next/navigation";
import { translate,type Locale } from "../lib/translations";
import { localeFromPath,localizedPath } from "../lib/routing";
const LanguageContext=createContext({locale:"ar" as Locale,t:(text:string)=>translate(text,"ar"),setLocale:(_locale:Locale)=>{}});
export function LanguageProvider({initialLocale,children}:{initialLocale:Locale;children:ReactNode}){
  const pathname=usePathname();
  const router=useRouter();
  const locale=pathname?localeFromPath(pathname):initialLocale;
  useEffect(()=>{document.documentElement.lang=locale;document.documentElement.dir=locale==="en"?"ltr":"rtl";},[locale]);
  function setLocale(next:Locale){router.push(localizedPath(pathname||"/",next)+window.location.search+window.location.hash,{scroll:false});}
  return <LanguageContext.Provider value={{locale,setLocale,t:(text)=>translate(text,locale)}}>{children}</LanguageContext.Provider>;
}
export const useLanguage=()=>useContext(LanguageContext);
export function T({text}:{text:string}){const {t}=useLanguage();return <>{t(text)}</>;}
