import { PageHero, PrimaryLink } from "../components/ui";
import { T } from "../components/language-provider";

export default function NotFound() {
  return <PageHero eyebrow="Page not found" title="We couldn’t find that page." text="Use the navigation or return to the home page."><div className="mt-8"><PrimaryLink href="/"><T text="Return home" /></PrimaryLink></div></PageHero>;
}
