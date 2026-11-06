import { pageMetadata } from "../../../lib/seo";
export const generateMetadata = pageMetadata("/story");
import { T } from "../../../components/language-provider";
import Image from "../../../components/localized-image";
import { PageHero, PrimaryLink } from "../../../components/ui";

export default function StoryPage() {
  return <>
    <PageHero eyebrow="The people behind the workshop" title="Meet the team in Riyadh." text="Get to know the people and the place before you visit. See the owner, the workshop team, and the tools used at our Saudi branch." />
    <section className="mx-auto grid w-[min(1180px,calc(100%-32px))] items-center gap-10 py-14 sm:py-20 lg:grid-cols-[.8fr_1.2fr]">
      <figure className="mx-auto w-full max-w-sm overflow-hidden rounded-3xl border border-line bg-surface"><div className="relative aspect-[3/4]"><Image src="/images/riyadh-owner.webp" alt="The owner seated inside the Riyadh workshop" fill sizes="(max-width: 768px) 90vw, 384px" className="object-cover object-top" /></div><figcaption className="px-5 py-4 text-xs font-bold"><T text="The owner" /></figcaption></figure>
      <div><div className="eyebrow"><T text="Your Riyadh workshop" /></div><h2 className="display mt-4 text-4xl font-semibold leading-[1.02] sm:text-5xl"><T text="A direct conversation with the people working on your car." /></h2><p className="mt-5 text-sm leading-7 text-muted"><T text="Visit Zain Car AC & Tuning Center in As Saadah, Riyadh. Tell our workshop team what your car is doing and discuss the next step directly." /></p><p className="mt-4 text-sm leading-7 text-muted"><T text="Share your vehicle and concern with our Riyadh workshop. Review your message in WhatsApp, then discuss inspection and timing with the team." /></p><div className="mt-7"><PrimaryLink href="/enquiry"><T text="Contact the Riyadh team" /></PrimaryLink></div></div>
    </section>
    <section className="border-y border-line bg-surface py-14 sm:py-20"><div className="mx-auto grid w-[min(1180px,calc(100%-32px))] gap-6 md:grid-cols-2">
      <figure className="min-w-0 self-start overflow-hidden rounded-xl border border-line bg-elevated"><div className="relative aspect-[960/610]"><Image src="/images/riyadh-team-wide.webp" alt="The team outside the Riyadh workshop" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" /></div><figcaption className="p-5"><h2 className="text-lg font-bold"><T text="The workshop team" /></h2><p className="mt-2 text-xs leading-6 text-muted"><T text="The people you can meet at our Riyadh branch." /></p></figcaption></figure>
      <div className="grid content-start gap-6">
        <figure className="overflow-hidden rounded-2xl border border-line bg-elevated"><div className="relative aspect-[4/3]"><Image src="/images/riyadh-tools.webp" alt="Tools and workbench at the Riyadh workshop" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" /></div><figcaption className="p-5 text-sm font-bold"><T text="Inside the Riyadh workshop" /></figcaption></figure>
        <div className="rounded-2xl border border-line p-6"><h2 className="text-lg font-bold"><T text="Visit our Riyadh branch" /></h2><p className="mt-3 text-sm leading-7 text-muted"><T text="Get directions to the Riyadh workshop or contact the Saudi team before you visit." /></p><div className="mt-5"><PrimaryLink href="/locations#riyadh"><T text="Find us in Riyadh" /></PrimaryLink></div></div>
      </div>
    </div></section>
  </>;
}
