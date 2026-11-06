# Client revision completion — 1 November 2026

## Implemented

- White/pale-blue default design, navy typography and blue actions; optional navy dark theme. Larger navigation, body text, labels, gallery captions and buttons.
- Business-name hero using a client-reference-based promotional owner/car composition. Exact supplied English and Arabic slogan rendered as real text. Urdu slogan is a working translation.
- Original supplied blue logo used in header/footer, favicon and social sharing image. Original source and former recolor retained.
- Four clear service areas: AC, electrical, mechanical, tuning.
- All 26 supplied service-list entries: eight winter, eight summer, ten mechanical. Each has explanatory content in Arabic, English and Urdu.
- Service guide links preselect the concern and specific service in the enquiry. The reviewed WhatsApp draft includes translated service details.
- Official Google Maps iframe codes obtained in the integrated browser from both client-supplied listings. Embedded on the branches page, with independent directions/phone/WhatsApp actions.
- Pakistan display spelling standardized to Lala Musa; stable internal branch identifiers retained.
- Riyadh Google reviews read directly in the integrated browser, with original text, author, rating, capture-relative age and source links. Homepage selection plus dedicated `/reviews` page.
- Supplied YouTube channel added, alongside existing TikTok.
- Localized metadata, source maps/geographic coordinates and sharing artwork updated. Sitemap now covers 21 localized pages when production indexing is enabled.
- Correct URL language passed into the server-rendered document language tag; independent `/ar`, `/ur`, `/en` routes retained.

## Google evidence and limits

The Saudi listing opened from `https://maps.app.goo.gl/wDcDp5qYmFY6GQ2o7?g_st=iwb` is **كهربائي سيارات زين باكستانى**, at **24.7045382, 46.8377692**, in **As Saadah**. This resolves the reference poster's Al Naseem conflict in favour of the owner's supplied map pin and actual listing.

At inspection, Google showed **4.8/5 from 22 reviews**. Four original Arabic entries and five original English entries were readable and recorded. The Arabic critical review is included on the full reviews page; an owner response is explicitly labelled as Google's translation. The Ahmad Almutairi quote is labelled as an excerpt because the visible source was abbreviated.

Google requires sign-in for the remaining reviews, searching and sorting in the integrated browser's limited view. The website does **not** claim to import all 22 reviews or provide a live feed. It displays the nine verified entries and links to Google's complete listing. No reviews or ratings were invented. Full automatic synchronization requires an authorized review source/integration; this delivery is a dated manual selection.

The Google listing's main phone is `+966 51 076 5064`, while the client supplied `+966 57 563 2860`. The latter is also present in the owner's visible response and is retained on the website. The client should reconcile the Google profile's main number separately; no Google profile edits were made.

The Pakistan pin is **32.7082151, 73.9498856**, on Qazian Road opposite NADRA. Both official embed codes and Riyadh review evidence are saved under `docs/review/`.

## Verification

- Production build and TypeScript validation pass.
- Seven existing enquiry-message checks pass, covering all three languages, both branches, URL encoding and omitted optional fields.
- All seven website pages checked at 390px and 1440px in all three languages: no horizontal document overflow or broken loaded images observed; localized headings/canonical paths present.
- Additional 320px English checks for home, services, enquiry, locations, gallery and reviews; Urdu home/services also checked.
- Arabic home, services and locations checked at 768px. Tablet hero adjusted to show the full portrait/car composition.
- Both map iframes present in each language; Riyadh map visually confirmed rendering inside the phone locations page.
- Mechanical guide selection confirmed to open `/ar/enquiry?concern=mechanical-1` with the correct translated service and Saudi WhatsApp destination.
- Review content matched the captured browser source; documentary workshop photos remain separate from the generated promotional hero.

## Delivery scope

Changes are in the local project and its preview. No Vercel deployment, domain purchase, Google profile edit, payment action or outbound WhatsApp message was performed. Final domain and production indexing still use the existing Vercel handoff instructions.
