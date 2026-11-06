# Zain Car AC & Tuning Center — Implementation Plan

## Current approved direction

The 31 October client feedback supersedes the earlier black/lime direction. The current revision uses white and pale-blue surfaces, navy typography, and blue actions. Light is the default; optional dark mode uses navy surfaces. The approved client reference supplies the owner/car promotional composition; real workshop photographs remain separate in the gallery and story.

Arabic is the default language; Urdu and English are selectable through independent URLs. Riyadh, Saudi Arabia is the primary market. Lala Musa remains an explicit secondary branch. Google Maps was checked in the integrated browser on 1 November 2026: the Riyadh pin confirms As Saadah. The client-provided contact number is retained because Google's listing number differs.

## 1. Purpose and visitor journey

Help a visitor immediately understand the service focus, recognize the real Riyadh workshop, and begin a useful conversation.

1. See the business name, exact client slogan, and the approved owner/car promotional composition.
2. Choose an enquiry or directions without scrolling.
3. Explore services, the team, or workshop photographs as needed.
4. Select a concern and workshop, add optional vehicle details, review the message, and continue to WhatsApp.

No invented reviews, ratings, prices, qualifications, repair guarantees, history, or appointment availability.

## 2. Separate pages

- `/`: owner/car promotional introduction, four service entry points, seasonal links, selected reviews, real team photograph, and a short enquiry process.
- `/services`: AC, auto-electrical, mechanical and tuning enquiry information, plus all 26 requested winter/summer/mechanical guide entries, localized and linked to enquiry selections.
- `/enquiry`: concern selection, optional vehicle and notes, workshop choice, live translated message preview, and WhatsApp link.
- `/locations`: Riyadh first, Lala Musa second; official Google Maps embeds obtained from the supplied listings, plus contact and directions information.
- `/story`: owner, team, tools, and workshop context supported by the supplied photographs.
- `/gallery`: responsive photographs; Riyadh selected initially, with Lalamusa and all-workshops filters.
- `/reviews`: attributed public reviews read in the integrated browser, with source links, capture date and the actual Google rating snapshot. The signed-out browser limits access; no claim of a full import or live synchronization is made.

The hero uses the client's exact slogan: “Quality Service. Smooth Drive. Fair Price.” / “جودة في الخدمة، سلاسة في الأداء، وسعر مناسب.” The supplied YouTube channel is linked in the footer. The original supplied blue logo replaces the prior lime recolor to match the revised palette. The Urdu slogan is a working translation for owner review.

The homepage introduces these destinations; each has its own route and content.

## 3. Visual system

- Strong business-name headline with a blue accent, generous space, and restrained borders.
- Client-inspired promotional hero artwork; documentary gallery and story photographs remain authentic and separate.
- Clear primary enquiry action, secondary directions action, and a phone fallback.
- Locally hosted Arabic/Urdu typography with correct RTL direction and readable line spacing.
- Compact mobile header; navigation closes after selection and supports Escape.
- Mobile contact strip appears after leaving the homepage hero and remains absent on the enquiry form.
- Photo cards use full width on narrow phones, two columns on tablets, and three on desktop.
- Consistent buttons, service icons, page introductions, contact band, and footer.

## 4. Content and assets

Use selected WebP files in `public/images/`. The wide team crop preserves the people in the original supplied group photograph. The owner portrait is used where it provides context. Restaurant portraits and unrelated group scenes are omitted.

Original unused source photographs remain excluded from version control. Local fonts include their license.

The supplied business information is used without adding unsupported service claims. Business hours, guarantees, prices, reviews, detailed tuning capabilities, and biographical claims are omitted where unconfirmed.

## 5. Implementation

- Next.js App Router, React, TypeScript, Tailwind CSS, and shared design tokens.
- Shared header/footer, translation dictionary, language context, and typed branch configuration.
- Arabic on a fresh root visit; the URL determines the language and server-rendered document `lang` and `dir`.
- Light on a fresh visit; a new theme preference key preserves deliberate blue-theme dark selections without inheriting the superseded dark default.
- Client-side enquiry state; required concern validation; optional details omitted cleanly.
- International WhatsApp destinations selected from branch configuration. Message text encoded safely.
- WhatsApp opens a draft for the visitor to review and send. The website does not send messages or confirm appointments.
- Separate development and production output directories prevent a production build from corrupting an active development preview.

## 6. Quality checks before handoff

- Production build and TypeScript checks.
- Automated enquiry tests for Arabic, Urdu, English, both branches, optional fields, and URL encoding.
- Browser review of every page on desktop and phone in all three languages.
- Narrow-phone gallery, headline, and header checks.
- Menu, gallery filters, required-concern validation, message preview, branch switching, and preference persistence.
- Check for horizontal overflow, broken images, correct direction, and visible primary actions.
- Capture desktop and mobile screenshots.

## 7. Release limits

## Emergency contact addition — 3 November 2026

- Separate `/ar/emergency`, `/ur/emergency` and `/en/emergency` pages, with localized metadata and sitemap entries.
- Quick required fields: car details, problem description and location. Riyadh selected initially; Lala Musa can be selected.
- Manual address, landmark or map link, plus optional device location on an explicit button press. Location permission denial leaves manual entry available. The site permits same-origin geolocation; HTTPS is required on the deployed site.
- WhatsApp message preview, selected branch recipient and direct phone alternative. No message is sent automatically and no form details are stored by the website.
- Discoverable through navigation, homepage, regular contact page and footer. Mobile contact strip is hidden on the emergency page.
- Homepage emergency entry is a prominent red button. Both forms share the client's exact 23-brand list in the requested order, with Arabic and Urdu names. Emergency contact requires a brand, problem and location; model/year is optional and included in the WhatsApp message when supplied.
- Production compilation and type checks passed. Deployment to the existing Vercel project is a separate release step.

The current delivery is the local Next.js website. No deployment, analytics service, booking calendar, account system, or lead database is required for this iteration. Workshop staff confirm timing, service scope, and estimates directly.
