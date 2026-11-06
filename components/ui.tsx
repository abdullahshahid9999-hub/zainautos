import { T } from "./language-provider";
import { Icon } from "./icon";
import Link from "./localized-link";
import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) { return <div className="eyebrow">{children}</div>; }
export function PageHero({ eyebrow, title, text, children }: { eyebrow: string; title: string; text: string; children?: ReactNode }) {
  return <section className="page-intro"><div className="site-container"><Eyebrow><T text={eyebrow} /></Eyebrow><h1 className="display page-title"><T text={title} /></h1><p className="page-description"><T text={text} /></p>{children}</div></section>;
}
export function PrimaryLink({ href, children }: { href: string; children: ReactNode }) { return <Link href={href} className="focus-ring primary-button">{children}<span className="directional-arrow"><Icon name="arrow" size={17} /></span></Link>; }
export function SecondaryLink({ href, children }: { href: string; children: ReactNode }) { return <Link href={href} className="focus-ring secondary-button">{children}</Link>; }
