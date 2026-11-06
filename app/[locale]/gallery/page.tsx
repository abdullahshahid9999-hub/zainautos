import { pageMetadata } from "../../../lib/seo";
export const generateMetadata = pageMetadata("/gallery");
import { GalleryGrid } from "../../../components/gallery-grid";
import { PageHero } from "../../../components/ui";
export default function GalleryPage(){return <><PageHero eyebrow="Inside the Riyadh workshop" title="The workshop. The people. The details." text="Take a closer look at our Riyadh workshop, the people you can meet, and the tools behind the work."/><section className="mx-auto w-[min(1180px,calc(100%-32px))] py-14 sm:py-20"><GalleryGrid/></section></>}
