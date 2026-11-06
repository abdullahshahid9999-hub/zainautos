import { BrandLogo } from "./brand-logo";
import { T } from "./language-provider";
import { PrimaryLink } from "./ui";
import { Icon } from "./icon";
import Link from "./localized-link";
import { LanguageLinks } from "./language-links";

export function SiteFooter(){
  return <>
    <section className="contact-band"><div className="site-container"><div><h2 className="display"><T text="Let’s start with your car."/></h2><p><T text="A cooling concern? An electrical issue? We are a message away."/></p></div><PrimaryLink href="/enquiry"><T text="Tell us the problem"/></PrimaryLink></div></section>
    <footer className="site-footer"><div className="site-container">
      <div className="footer-top">
        <div className="footer-about"><Link href="/" className="brand-lockup"><BrandLogo/></Link><p className="footer-copy"><T text="AC, electrical, mechanical and tuning enquiries in As Saadah, Riyadh. Our Lala Musa branch also welcomes customers in Pakistan."/></p></div>
        <div><h2 className="footer-title"><T text="Explore"/></h2><div className="footer-links"><Link href="/services"><T text="Services"/></Link><Link href="/story"><T text="Our story"/></Link><Link href="/gallery"><T text="Workshop gallery"/></Link><Link href="/reviews"><T text="Reviews"/></Link><Link href="/enquiry"><T text="Start an enquiry"/></Link><a href="https://www.youtube.com/@ZainPakistani-l8b/shorts" target="_blank" rel="noopener noreferrer"><T text="YouTube Shorts"/> ↗</a><a href="https://www.tiktok.com/@zainpakistanicarac" target="_blank" rel="noopener noreferrer"><T text="TikTok ↗"/></a></div></div>
        <div><h2 className="footer-title"><T text="Find us"/></h2><div className="footer-links"><Link href="/locations#riyadh"><T text="Riyadh, Saudi Arabia"/></Link><a href="tel:+966575632860"><bdi dir="ltr">+966 57 563 2860</bdi></a><Link href="/locations#lalamusa"><T text="Lala Musa, Pakistan"/></Link><a href="tel:+923137500356"><bdi dir="ltr">+92 313 750 0356</bdi></a></div></div>
      </div>
      <Link href="/emergency" className="emergency-shortcut"><Icon name="phone" size={17}/><T text="Emergency contact"/><span aria-hidden="true">↗</span></Link>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} <bdi dir="ltr">Zain Car AC &amp; Tuning Center</bdi></span><LanguageLinks/><span className="flex items-center gap-2"><Icon name="pin" size={13}/><T text="As Saadah, Riyadh"/></span></div>
    </div></footer>
    <div style={{background:"#0a0a0a",borderTop:"1px solid #222"}}>
      <div className="site-container" style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"0.5rem",padding:"0.75rem 0"}}>
        <span style={{color:"#a0a0a0",fontSize:"0.78rem",letterSpacing:"0.01em"}}>
          Powered by <a href="https://quantumsolutiongroup.com" target="_blank" rel="noopener noreferrer" style={{color:"#60a5fa",fontWeight:600,textDecoration:"none"}}>Quantum Solution Group</a>
          <span style={{color:"#555",margin:"0 0.4rem"}}>|</span>
          <span style={{color:"#d1d5db"}}>Abdullah Shahid</span>
        </span>
        <span style={{display:"flex",alignItems:"center",gap:"0.5rem",color:"#a0a0a0",fontSize:"0.78rem"}}>
          <span style={{background:"#1a1a2e",border:"1px solid #2a2a4a",borderRadius:"4px",padding:"1px 7px",color:"#818cf8",fontWeight:700,fontSize:"0.72rem",letterSpacing:"0.05em"}}>REAL</span>
          <span style={{color:"#555"}}>©</span>
          <span style={{color:"#e5e7eb",fontWeight:600}}>2026 Zain Autos</span>
        </span>
      </div>
    </div>
  </>;
}
