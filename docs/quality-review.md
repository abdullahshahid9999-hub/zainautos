# Website quality review — 31 October 2026

## Changes reviewed

Reworked the first impression around a short headline, real Riyadh workshop photography, matte black and lime colors, immediate enquiry/directions actions, locally hosted Arabic typography, and a simpler visual hierarchy. Retained separate pages, Arabic by default, Urdu/English options, dark by default, and light mode.

## Checks completed

- All six routes reviewed at 1440px desktop and 390px phone widths in Arabic, English, and Urdu. Correct page headings and RTL/LTR direction; no horizontal document overflow or broken loaded images observed.
- All six routes checked at 768px tablet width in English.
- Additional 320px checks for Urdu home/gallery/enquiry, English home/gallery, and Arabic gallery/enquiry.
- Arabic phone primary enquiry action ends at approximately 406px within an 844px screen. The fixed contact strip is absent while the homepage hero is visible.
- Mobile navigation opens, closes after choosing a page, and closes with Escape.
- Gallery filters switch between Riyadh, Lalamusa, and all workshops. All-workshops view displays nine cards. Cards are 273px wide at a 320px viewport instead of narrow image strips.
- Missing concern shows translated validation and focuses the first concern control.
- Vehicle and notes update the live message preview. Switching workshop changes the WhatsApp destination. Switching language translates the draft while preserving entered details.
- Riyadh destination: `966575632860`; Lalamusa destination: `923137500356`.
- Language and theme preferences survive a reload. Phone light-mode gallery was visually checked.
- Seven automated enquiry tests pass: three languages × two branches, plus omitted optional fields. Tests include safe encoding of ampersands and Arabic/Urdu text.
- Optimized production build and its TypeScript validation pass.
- No runtime errors were present in the inspected browser log. An image-priority warning was addressed for the initial gallery and primary locations image.

## Visual evidence

- [Arabic desktop](review/desktop-arabic.jpg)
- [Arabic phone](review/mobile-arabic.jpg)

## Limits

WhatsApp draft links were inspected without sending a message. This review does not measure real visitor conversion rates or certify business claims, native translation quality, every browser, or deployed network performance. Some browser review calls timed out; the affected page states were subsequently inspected successfully.

No invented reviews, pricing, qualifications, guarantees, or history were added. Unconfirmed details remain omitted. This delivery remains local.
