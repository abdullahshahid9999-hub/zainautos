"use client";
import { branches } from "../lib/branches";
import { useLanguage } from "./language-provider";
export function BranchMap({branch}:{branch:keyof typeof branches}){
  const {t,locale}=useLanguage();
  const title=branch==="riyadh"?"Google map for the Riyadh workshop":"Google map for the Lala Musa workshop";
  const src=branches[branch].embedUrl.replace(/!1s(ar|en)!2s/g,"!1s"+locale+"!2s");
  return <iframe className="branch-map" src={src} title={t(title)} loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>;
}
