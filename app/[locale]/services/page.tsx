import { pageMetadata } from "../../../lib/seo";
export const generateMetadata=pageMetadata("/services");
import { T } from "../../../components/language-provider";
import { PageHero,PrimaryLink } from "../../../components/ui";
import { Icon } from "../../../components/icon";
import Link from "../../../components/localized-link";
import { serviceGroups } from "../../../lib/service-guides";
const services=[
{id:"ac",icon:"snow" as const,title:"Car air conditioning",text:"Warm air, weak airflow, or cooling that changes on the road? Start here."},
{id:"electrical",icon:"bolt" as const,title:"Auto electrical",text:"A warning light or an electrical feature not working? Tell us what you have noticed."},
{id:"mechanical",icon:"wrench" as const,title:"Mechanical repair",text:"Engine, brakes, suspension or routine maintenance? Tell us what needs attention."},
{id:"tuning",icon:"gauge" as const,title:"Tuning enquiries",text:"Ask about the tuning work available for your make and model."}
];
export default function ServicesPage(){
return <>
<PageHero eyebrow="Riyadh workshop services" title="Services for your car." text="Explore AC, auto-electrical, mechanical and tuning services. Find a familiar symptom in our seasonal guides and contact the workshop."/>
<section className="site-container section-pad">
<div className="service-deck">{services.map((service,index)=><article id={service.id} key={service.id} className="service-tile scroll-mt-28"><div className="service-tile-top"><Icon name={service.icon} size={30}/><span className="service-index">0{index+1}</span></div><h3><T text={service.title}/></h3><p><T text={service.text}/></p><div className="mt-6"><PrimaryLink href="/enquiry"><T text="Ask about your car"/></PrimaryLink></div></article>)}</div>
<div className="guide-group"><h2 className="display"><T text="Care for every season."/></h2><p className="guide-intro"><T text="Service guidance helps describe a concern; inspection is needed to identify the cause. Confirm service availability for your vehicle with your chosen branch."/></p><nav className="season-nav" aria-label="Service guides">{serviceGroups.map(group=><a key={group.id} href={"#"+(group.id==="mechanical"?"mechanical-guide":group.id)}><T text={group.title.en}/></a>)}</nav></div>
{serviceGroups.map(group=><section id={group.id==="mechanical"?"mechanical-guide":group.id} className="guide-group" key={group.id}><h2 className="display"><T text={group.title.en}/></h2><p className="guide-intro"><T text={group.intro.en}/></p><div className="guide-list">{group.items.map(item=><details key={item.id} className="guide-item"><summary><span><T text={item.title.en}/></span></summary><p><T text={item.description.en}/></p><Link className="section-link" href={"/enquiry?concern="+item.id}><T text="Discuss this concern"/><Icon name="arrow" size={17}/></Link></details>)}</div></section>)}
</section>
</>;
}
