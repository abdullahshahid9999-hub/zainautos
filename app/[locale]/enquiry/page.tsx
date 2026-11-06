import { pageMetadata } from "../../../lib/seo";
export const generateMetadata = pageMetadata("/enquiry");
import { T } from "../../../components/language-provider";
import { EnquiryForm } from "../../../components/enquiry-form";
import { PageHero } from "../../../components/ui";
import { Icon } from "../../../components/icon";
import Link from "../../../components/localized-link";

export default function EnquiryPage(){
  return <>
    <PageHero eyebrow="Speak with the Riyadh team" title="Tell us what changed." text="Choose the closest concern, add your car, and review your message. We will continue the conversation on WhatsApp."/>
    <section className="site-container grid gap-9 py-10 sm:py-14 lg:grid-cols-[.7fr_1.3fr]">
      <aside className="lg:sticky lg:top-28 lg:self-start"><div className="flex items-center gap-3 text-brand"><Icon name="pin" size={22}/><b><T text="As Saadah, Riyadh"/></b></div><h2 className="display mt-5 text-2xl"><T text="You talk to the workshop directly."/></h2><p className="mt-4 text-sm leading-7 text-muted"><T text="No account. No long form. Just the details that help our team understand your car."/></p><p className="mt-4 text-sm leading-7 text-muted"><T text="Your message opens in WhatsApp for review. Sending it does not confirm an appointment."/></p><a className="mt-5 inline-block text-sm font-bold text-brand" href="tel:+966575632860"><bdi dir="ltr">+966 57 563 2860</bdi></a></aside>
      <div><Link href="/emergency" className="emergency-shortcut emergency-enquiry-link"><Icon name="phone" size={17}/><T text="Need urgent help? Emergency contact"/><span aria-hidden="true">↗</span></Link><EnquiryForm/></div>
    </section>
  </>;
}
