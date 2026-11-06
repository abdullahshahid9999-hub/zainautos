"use client";
import { BrandLogo } from "./brand-logo";
import { T, useLanguage } from "./language-provider";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "./theme-toggle";
import { Icon } from "./icon";
import { branches } from "../lib/branches";
import Link from "./localized-link";
import { usePathname } from "next/navigation";
import { stripLocale } from "../lib/routing";
import { useEffect, useState } from "react";

const links = [{href:"/services",label:"Services"},{href:"/enquiry",label:"Contact"},{href:"/emergency",label:"Emergency"},{href:"/locations",label:"Locations"},{href:"/story",label:"Our story"},{href:"/gallery",label:"Gallery"}];
export function SiteHeader() {
  const {t}=useLanguage();
  const path=stripLocale(usePathname());
  const [open,setOpen]=useState(false);
  const [showMobileContact,setShowMobileContact]=useState(path!=="/");
  useEffect(()=>{
    const hero=document.querySelector(".hero-stage");
    if(!hero){setShowMobileContact(true);return;}
    const observer=new IntersectionObserver(([entry])=>setShowMobileContact(!entry.isIntersecting),{rootMargin:"-70px 0px 0px"});
    observer.observe(hero);
    return ()=>observer.disconnect();
  },[path]);
  return <>
    <header className="site-header" onKeyDown={event=>{if(event.key==="Escape")setOpen(false);}}>
      <div className="site-container header-inner">
        <Link href="/" className="brand-lockup focus-ring" aria-label={t("Zain Car AC & Tuning Center home")} onClick={()=>setOpen(false)}><BrandLogo priority/></Link>
        <nav className="desktop-nav" aria-label={t("Primary navigation")}>{links.map(link=><Link key={link.href} href={link.href} aria-current={path===link.href?"page":undefined}><T text={link.label}/></Link>)}</nav>
        <div className="header-controls"><Link href="/emergency" className="header-emergency focus-ring" aria-label={t("Emergency Services Available")} title={t("Emergency Services Available")} onClick={()=>setOpen(false)}><Icon name="phone" size={18}/><span><T text="Emergency Services Available"/></span></Link><LanguageSwitcher/><ThemeToggle/><Link href="/enquiry" className="primary-button header-cta"><T text="Start an enquiry"/><span className="directional-arrow"><Icon name="arrow" size={15}/></span></Link><button type="button" className="menu-control focus-ring" aria-controls="mobile-navigation" aria-expanded={open} aria-label={t(open?"Close navigation":"Open navigation")} onClick={()=>setOpen(!open)}><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">{open?<path d="m6 6 12 12M6 18 18 6"/>:<path d="M4 8h16M4 16h16"/>}</svg></button></div>
      </div>
      {open&&<nav id="mobile-navigation" className="mobile-nav" aria-label={t("Mobile navigation")}>{links.map(link=><Link key={link.href} href={link.href} aria-current={path===link.href?"page":undefined} onClick={()=>setOpen(false)}><T text={link.label}/></Link>)}</nav>}
    </header>
    {path!=="/enquiry"&&path!=="/emergency"&&showMobileContact&&<div className="mobile-contact"><Link href="/enquiry" className="primary-button"><T text="Start a WhatsApp enquiry"/><span className="directional-arrow"><Icon name="arrow" size={17}/></span></Link><a className="mobile-phone focus-ring" href={"tel:+"+branches.riyadh.phone} aria-label={t("Call the Riyadh workshop")}><Icon name="phone"/></a></div>}
  </>;
}
