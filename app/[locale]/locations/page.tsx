import { pageMetadata } from "../../../lib/seo";
export const generateMetadata=pageMetadata("/locations");
import { T } from "../../../components/language-provider";
import Image from "../../../components/localized-image";
import { PageHero } from "../../../components/ui";
import { BranchMap } from "../../../components/branch-map";
import { branches } from "../../../lib/branches";
export default function LocationsPage(){return <>
<PageHero eyebrow="Find us" title="Two branches. One direct conversation." text="Visit our Riyadh workshop in As Saadah or our Lala Musa branch in Pakistan. Find each location on the map and speak with the team before you visit."/>
<section className="site-container section-pad space-y-10">{Object.entries(branches).map(([key,branch])=><article id={branch.id} key={key} className="branch-card scroll-mt-28"><div className="branch-summary"><div className="branch-photo"><Image src={branch.image} alt={branch.alt} fill priority={key==="riyadh"} sizes="(max-width:640px) 100vw, 45vw" className="object-cover"/></div><div className="branch-info"><span className="eyebrow"><T text={key==="riyadh"?"Your Riyadh workshop":"Also in Pakistan"}/></span><h2><T text={branch.title}/></h2><p><T text={branch.country}/></p><p className="mt-4"><bdi dir="auto">{branch.address}</bdi></p><div className="branch-actions"><a href={"https://wa.me/"+branch.phone} target="_blank" rel="noopener noreferrer" className="primary-button"><T text="Start a WhatsApp enquiry"/></a><a href={branch.mapUrl} target="_blank" rel="noopener noreferrer" className="secondary-button"><T text="Directions ↗"/></a></div><p><T text="Call / WhatsApp"/> <a className="font-bold text-ink" href={"tel:+"+branch.phone}><bdi dir="ltr">{branch.displayPhone}</bdi></a></p><p className="mt-3"><T text="Contact the workshop for opening hours and availability."/></p></div></div><BranchMap branch={key as keyof typeof branches}/></article>)}</section>
</>;}
