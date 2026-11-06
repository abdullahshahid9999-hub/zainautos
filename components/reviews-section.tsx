import Link from "./localized-link";
import { Eyebrow } from "./ui";
import { T } from "./language-provider";
import { googleReviews,reviewSnapshot,type GoogleReview } from "../lib/google-reviews";

export function ReviewCard({review}:{review:GoogleReview}){
 return <article className="review-card"><div className="review-stars" aria-label={review.rating+" / 5"}>{"★".repeat(review.rating)}<span className="text-muted">{"☆".repeat(5-review.rating)}</span></div><blockquote lang={review.language} dir="auto">{review.text}{review.excerpt&&<>… <span className="review-note"><T text="Review excerpt"/></span></>}</blockquote><cite dir="auto">{review.author}</cite><span className="review-note"><T text={review.age}/></span>{review.response&&<details className="mt-4 border-t border-line pt-3"><summary className="cursor-pointer text-sm font-bold"><T text="Owner response (Google translation)"/></summary><p lang="ar" dir="rtl" className="mt-3 text-sm text-muted">{review.response}</p></details>}<a className="section-link" href={reviewSnapshot.sourceUrl} target="_blank" rel="noopener noreferrer"><T text="View on Google Maps"/> ↗</a></article>;
}
export function ReviewOverview(){return <div className="review-overview"><span className="review-score" dir="ltr">4.8<span className="text-base text-muted"> / 5</span></span><div><div className="review-stars" aria-hidden="true">★★★★★</div><span><T text="Google rating · 22 reviews"/></span></div><span><T text="Checked 1 November 2026"/></span></div>;}
export function ReviewsSection(){
 const featured=[googleReviews[0],googleReviews[2],googleReviews[3]];
 return <section className="site-container section-pad"><div className="section-heading"><div><Eyebrow><T text="Reviews"/></Eyebrow><h2 className="display"><T text="From our Google reviews."/></h2><ReviewOverview/></div><Link className="section-link" href="/reviews"><T text="View customer reviews"/> ↗</Link></div><div className="review-grid">{featured.map(review=><ReviewCard key={review.id} review={review}/>)}</div><p className="review-note"><T text="Selected public Google reviews, checked 1 November 2026. Original wording is preserved. This is a dated selection, not a live review feed."/></p></section>;
}
