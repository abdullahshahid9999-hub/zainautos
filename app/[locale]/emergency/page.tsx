import { pageMetadata } from "../../../lib/seo";
import { EmergencyForm } from "../../../components/emergency-form";
import { T } from "../../../components/language-provider";
import { Eyebrow } from "../../../components/ui";

export const generateMetadata = pageMetadata("/emergency");

export default function EmergencyPage() {
  return <section className="site-container emergency-layout">
    <div className="emergency-intro">
      <Eyebrow><T text="Emergency contact"/></Eyebrow>
      <h1 className="display"><T text="Need urgent help with your car?"/></h1>
      <p><T text="Share your car details, the problem and your location. Open a ready-to-send WhatsApp message for the workshop."/></p>
      <p className="emergency-help"><T text="Riyadh is selected by default. Choose Lala Musa if you need to contact our Pakistan branch."/></p>
    </div>
    <EmergencyForm/>
  </section>;
}
