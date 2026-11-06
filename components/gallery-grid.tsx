"use client";
import { T, useLanguage } from "./language-provider";
import Image from "./localized-image";
import { useState } from "react";

const images = [
  { src: "/images/riyadh-front-day.webp", alt: "Daytime entrance to the Riyadh workshop", label: "Your Riyadh workshop", branch: "riyadh", fit: "object-cover" },
  { src: "/images/riyadh-team-wide.webp", alt: "The team outside the Riyadh workshop", label: "The workshop team", branch: "riyadh", fit: "object-contain" },
  { src: "/images/riyadh-tools.webp", alt: "Tools and workbench at the Riyadh workshop", label: "Workshop equipment", branch: "riyadh", fit: "object-cover" },
  { src: "/images/riyadh-owner.webp", alt: "The owner seated inside the Riyadh workshop", label: "The owner", branch: "riyadh", fit: "object-cover object-top" },
  { src: "/images/riyadh-front-night.webp", alt: "The Riyadh workshop frontage at night", label: "Riyadh workshop", branch: "riyadh", fit: "object-cover" },
  { src: "/images/riyadh-8.webp", alt: "Vehicle being checked at the Riyadh workshop", label: "Riyadh workshop", branch: "riyadh", fit: "object-cover" },
  { src: "/images/pakistan-11.webp", alt: "Technician working at the Lalamusa workshop", label: "Lalamusa workshop", branch: "lalamusa", fit: "object-cover" },
  { src: "/images/pakistan-10.webp", alt: "Diagnostic equipment at the workshop", label: "Workshop equipment", branch: "lalamusa", fit: "object-cover" },
  { src: "/images/pakistan-2.webp", alt: "Vehicle inside the Lalamusa workshop", label: "Lalamusa workshop", branch: "lalamusa", fit: "object-cover" },
];

export function GalleryGrid() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState("riyadh");
  const shown = filter === "all" ? images : images.filter(image => image.branch === filter);
  return <>
    <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label={t("Filter gallery")}>{[["riyadh","Riyadh"],["lalamusa","Lalamusa"],["all","All workshops"]].map(([key,label]) => <button type="button" onClick={() => setFilter(key)} aria-pressed={filter === key} key={key} className={"focus-ring rounded-md border px-4 py-3 text-base font-bold transition " + (filter === key ? "border-brand bg-[color:var(--brand-soft)] text-brand" : "border-line bg-surface text-muted hover:border-brand")}><T text={label} /></button>)}</div>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">{shown.map((image,index) => <figure key={image.src} className="group min-w-0 overflow-hidden rounded-xl border border-line bg-elevated">
      <div className="relative aspect-[4/3]"><Image src={image.src} alt={image.alt} fill priority={index===0} sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) calc(50vw - 32px), 360px" className={image.fit + " transition duration-500 group-hover:scale-[1.025]"} /></div>
      <figcaption className="border-t border-line bg-surface px-4 py-3 text-base font-bold"><T text={image.label} /></figcaption>
    </figure>)}</div>
  </>;
}
