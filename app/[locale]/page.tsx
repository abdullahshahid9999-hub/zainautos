import { pageMetadata } from "../../lib/seo";
export const generateMetadata = pageMetadata("/");
import Link from "../../components/localized-link";
import { T } from "../../components/language-provider";
import Image from "../../components/localized-image";
import { Eyebrow, PrimaryLink, SecondaryLink } from "../../components/ui";
import { Icon } from "../../components/icon";
import { ReviewsSection } from "../../components/reviews-section";

const services = [
  {id:"ac",icon:"snow" as const,title:"Car air conditioning",text:"Warm air, weak airflow, or cooling that changes on the road? Start here."},
  {id:"electrical",icon:"bolt" as const,title:"Auto electrical",text:"A warning light or an electrical feature not working? Tell us what you have noticed."},
  {id:"mechanical",icon:"wrench" as const,title:"Mechanical repair",text:"Engine, brakes, suspension or routine maintenance? Tell us what needs attention."},
  {id:"tuning",icon:"gauge" as const,title:"Tuning enquiries",text:"Ask about the tuning work available for your make and model."},
];

export default function Home(){
  return <>
    <section className="hero-stage">
      <div className="hero-art"><Image src="/images/owner-car-hero.webp" alt="Zain with a silver car — promotional portrait" fill priority sizes="100vw"/></div>
      <div className="site-container hero-layout"><div className="hero-copy">
        <Eyebrow><T text="Riyadh · Saudi Arabia"/></Eyebrow>
        <h1 className="hero-title"><span><T text="Zain Car AC"/></span>{" "}<span className="hero-accent"><T text="& Tuning Center"/></span></h1>
        <p className="hero-slogan"><T text="Quality Service. Smooth Drive. Fair Price."/></p>
        <div className="hero-actions"><PrimaryLink href="/enquiry"><T text="Start a WhatsApp enquiry"/></PrimaryLink><SecondaryLink href="/locations#riyadh"><T text="Get directions"/></SecondaryLink></div>
        <Link href="/emergency" className="emergency-home-button"><Icon name="phone" size={20}/><T text="Emergency Services Available"/><span aria-hidden="true">↗</span></Link>
      </div></div>
    </section>
    <div className="service-ribbon"><div className="site-container"><span className="ribbon-item"><Icon name="snow"/><T text="Car AC care"/></span><span className="ribbon-item"><Icon name="bolt"/><T text="Auto electrical"/></span><span className="ribbon-item"><Icon name="wrench"/><T text="Mechanical repair"/></span><span className="ribbon-item"><Icon name="gauge"/><T text="Tuning enquiries"/></span></div></div>

    <section className="site-container section-pad">
      <div className="section-heading"><div><Eyebrow><T text="Your car. Our starting point."/></Eyebrow><h2 className="display"><T text="What brings you in?"/></h2></div><Link href="/services" className="section-link"><T text="Explore our services"/><span className="directional-arrow"><Icon name="arrow" size={17}/></span></Link></div>
      <div className="service-deck">{services.map((service,index)=><Link key={service.id} href={"/services#"+service.id} className="service-tile"><div className="service-tile-top"><Icon name={service.icon} size={29}/><span className="service-index">0{index+1}</span></div><h3><T text={service.title}/></h3><p><T text={service.text}/></p><span className="section-link"><T text="Find out more"/><span className="directional-arrow"><Icon name="arrow" size={16}/></span></span></Link>)}</div>
    </section>

    <section className="people-section"><div className="site-container section-pad"><div className="section-heading"><div><Eyebrow><T text="Find your service"/></Eyebrow><h2 className="display"><T text="Care for every season."/></h2><p className="feature-copy"><T text="Explore the common concerns drivers notice in winter and summer, plus mechanical maintenance."/></p></div><PrimaryLink href="/services"><T text="Explore our services"/></PrimaryLink></div><div className="season-nav"><Link href="/services#winter"><T text="Winter concerns"/></Link><Link href="/services#summer"><T text="Summer concerns"/></Link><Link href="/services#mechanical-guide"><T text="Mechanical repair"/></Link></div></div></section>
    <ReviewsSection/>
    <section className="people-section"><div className="site-container section-pad people-grid">
      <div><Eyebrow><T text="A workshop with people behind it."/></Eyebrow><h2 className="display feature-title"><T text="Meet the team before you meet the workshop."/></h2><p className="feature-copy"><T text="Real people. A real workshop in As Saadah. Get to know the team, then speak to us directly about your car."/></p><div className="mt-7"><SecondaryLink href="/story"><T text="Meet our team"/></SecondaryLink></div><div className="owner-note"><div className="owner-avatar"><Image src="/images/riyadh-owner.webp" alt="The owner seated inside the Riyadh workshop" fill sizes="58px" className="object-cover object-top"/></div><div><b><T text="Zain Car AC & Tuning Center"/></b><span><T text="Riyadh · Saudi Arabia"/></span></div></div></div>
      <div><div className="people-photo"><Image src="/images/riyadh-team-wide.webp" alt="The team outside the Riyadh workshop" fill sizes="(max-width:850px) 100vw, 60vw" className="object-cover"/></div><div className="photo-footer"><span><T text="The workshop team"/></span><Link href="/gallery" className="section-link"><T text="More workshop photos"/><span className="directional-arrow"><Icon name="arrow" size={15}/></span></Link></div></div>
    </div></section>

    <section className="site-container section-pad process-strip"><div><Eyebrow><T text="From a question to a conversation."/></Eyebrow><h2 className="display feature-title"><T text="Your next step is simple."/></h2><p className="feature-copy"><T text="No account. No long form. Just the details that help our team understand your car."/></p></div><div className="process-items">{[["01","Describe the issue","Tell us what changed and which car you drive."],["02","Review your message","Riyadh is selected. Check your details before opening WhatsApp."],["03","Talk to the workshop","Discuss the inspection, timing, and any estimate directly."]].map(([number,title,text])=><article key={number} className="process-item"><span className="process-no">{number}</span><h3><T text={title}/></h3><p><T text={text}/></p></article>)}</div></section>
  </>;
}
