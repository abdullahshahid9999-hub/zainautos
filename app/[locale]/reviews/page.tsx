import { pageMetadata } from "../../../lib/seo";
export const generateMetadata=pageMetadata("/reviews");
import { PageHero } from "../../../components/ui";
import { T } from "../../../components/language-provider";
import { ReviewCard,ReviewOverview } from "../../../components/reviews-section";
import { googleReviews,reviewSnapshot } from "../../../lib/google-reviews";
export default function ReviewsPage(){return <><PageHero eyebrow="Reviews" title="Customer reviews from Riyadh." text="Read the original words shared by customers on our Riyadh Google Maps listing."/><section className="site-container section-pad"><div className="section-heading"><ReviewOverview/><a className="primary-button" href={reviewSnapshot.sourceUrl} target="_blank" rel="noopener noreferrer"><T text="Read all reviews on Google"/> ↗</a></div><p className="guide-intro"><T text="Selected public Google reviews, checked 1 November 2026. Original wording is preserved. This is a dated selection, not a live review feed."/></p><div className="review-grid">{googleReviews.map(review=><ReviewCard key={review.id} review={review}/>)}</div></section></>;}
