# Zain Car AC & Tuning Center — Client Change Report

**Prepared:** 1 November 2026  
**Purpose:** consolidate the client's requests before the next website revision.  
**Status:** assessment only; no website code, deployment, payment, or domain settings were changed for this report.

## 1. Main conclusion

The latest feedback asks for a substantial visual and content revision. It supersedes the earlier black-and-lime direction: the client now wants a decent, light/white website, blue styling like the supplied references, larger typography, and a prominent business-name/owner/car composition on the first screen.

The existing multilingual Next.js structure can be retained. The main work is a redesigned homepage and brand presentation, expanded service content, accurate branch maps, and real customer reviews.

**Immediate priorities:**

1. Redesign the first screen in the requested white-and-blue direction.
2. Increase readable text sizes throughout the website.
3. Add the exact English/Arabic slogan.
4. Add winter, summer, and mechanical-repair content.
5. Embed a Google map for each branch using the supplied locations.
6. Add genuine Arabic Google reviews once the review source/content is available.
7. Resolve the Riyadh district, final logo/name styling, and Pakistan branch spelling before publishing updated business details.

## 2. Evidence and scope

### Material reviewed

- Both `chat.txt` and `chat.md` inside the supplied WhatsApp ZIP. These are two presentations of the same conversation, not independent confirmations.
- All ten user-provided Urdu audio transcripts. These replace direct listening for this assessment.
- All three attached client images: the promotional owner poster, the white/blue website mockup, and the white/blue Arabic promotional layout.
- Current local source for the homepage, services, locations, enquiry form, branding, theme, translations, footer, branch configuration, and SEO helpers.
- The earlier direct request in this chat to use full embedded Google Maps on the page showing both branches.

### Limits

The ZIP contains text exports only. Its omitted audio, image, document, and call entries cannot be reconstructed. The two PDFs mentioned in the conversation were not included in the archive. I did not independently verify the OGG recordings or assume their wording beyond the supplied transcripts.

Audio 3 and Audio 4 contain the same request about using an AI portrait; they represent one requirement. Audio references below use your transcript numbering; export timestamps are cited only where the text export itself supplies the evidence.

The comparison is against local source, not a verification of the currently deployed Vercel version. The two supplied short Google Maps links could not be resolved by the web reader, so the exact pins and Google review listings remain unverified.

Client statements and forwarded material are requirements evidence. Commercial discussion and unrelated messages are not instructions to change deployment access, buy a domain, send messages, or publish private information.

## 3. Required changes

### R1 — Change the primary visual direction

**Evidence:** Audio 8 explicitly requests a light, decent, white page. The 7:55 PM export message asks whether the blue reference can be built. Images 2 and 3 consistently show white/light-blue surfaces and navy/blue branding.

**Current source:** matte-black default, acid-lime buttons, silver text, a dark workshop-photo hero; the light theme also retains lime accents.

**Required change:**

- Use white and very light blue as the main surfaces, navy for readable text, and blue for primary brand accents.
- Make the initial/default presentation light. Merely switching the existing site to its current light mode will not match the requested reference.
- Keep the layout restrained and modern; use the images as composition references rather than reproducing every decorative ribbon.
- A yellow secondary accent appears in Image 3; its use is a design decision to settle with the selected reference.
- A dark-mode option can remain if desired. The client did not explicitly request its removal.

**Acceptance:** a fresh visitor sees the requested light presentation, including a light hero and appropriately recolored buttons/logo.

### R2 — Rebuild the first-screen composition

**Evidence:** Audios 2 and 7 request important content immediately on opening, the business name prominently at the top/front, a contact option near the top, an owner photograph, and a car arranged like the reference.

**Current source:** the hero leads with “Cool air. Better drives.” over a real workshop entrance, with the owner introduced further down the page.

**Required change:**

- Lead with **Zain Car AC And Tuning**, with the final business-name styling reconciled with the existing “Zain Car AC & Tuning Center” name.
- Show the approved Arabic brand/service wording prominently. Audio 8 mentions “خدمات السيارات”; the supplied images use several different Arabic lines, so one exact final wording must be selected.
- Include an approved owner portrait and a car in a balanced hero composition.
- Keep a clear WhatsApp/contact action in the first screen and accessible header navigation.
- Keep core headings, service labels, slogan, and contact buttons as real website text, even if the composition uses client-supplied artwork.
- Reflow the composition for phones so the business name, main message, and contact action remain readable.

**Clarification:** Audio 7's instruction about moving “the bottom writing” to the end is ambiguous. The likely reference is the branch/contact or promotional strip at the bottom of the mockup. Confirm which strip is meant before removing important first-screen information.

### R3 — Add the exact supplied slogan

**Evidence:** forwarded text at **4:59:36 PM**, reinforced by Audio 2.

**English:** Quality Service. Smooth Drive. Fair Price.

**Arabic:** جودة في الخدمة، سلاسة في الأداء، وسعر مناسب.

**Current source:** this exact slogan is absent.

**Required change:** place the slogan prominently in the hero, using larger/bolder typography as requested. Preserve the client's supplied wording and punctuation where practical. Obtain or approve an Urdu version instead of inventing a client-approved translation.

Do not replace it with the alternative slogans embedded in the reference images without confirmation.

### R4 — Increase typography throughout the website

**Evidence:** Audios 2, 8, and 10 repeatedly request larger, bolder, clearly readable fonts.

**Current source:** headings are already large, but many navigation items, captions, controls, footer links, and contact details use small text, often 10–13px.

**Required change:** review the whole type scale, not just the hero headline. As an implementation target, use about 16–18px for main reading text and comfortably readable navigation, buttons, labels, and branch details. These sizes are recommendations, not numeric specifications from the client.

Arabic and Urdu require suitable line height and visual checking. Avoid shrinking text excessively to fit mobile layouts.

### R5 — Expand services into clear areas, including mechanical repair

**Evidence:** Audio 6 and the **7:41:55 PM** forwarded mechanical list.

**Current source:** three short categories: car AC, auto electrical, and tuning enquiries. Mechanical repair has no dedicated section.

**Required change:**

- Add a substantial **Mechanical Repair & Maintenance** section.
- Keep AC, auto-electrical work, and tuning understandable as separate service areas.
- Present the client's ten mechanical items listed in Appendix A.
- Add matching enquiry choices so a mechanical-service visitor can describe the work needed.
- Reflect the expanded coverage in homepage service links, translations, and relevant page descriptions.
- Confirm branch availability for specialized work such as gearbox repair and diesel glow plugs before implying every branch handles every listed service.

Separate service-detail pages could be added later. The client requested proper service sections, not a mandatory new page for each individual repair.

### R6 — Add winter and summer problem guides

**Evidence:** Audio 5; **7:41:54–55 PM** forwarded seasonal lists.

**Current source:** no winter/summer grouping or explanatory symptom content.

**Required change:**

- Create two clear groups: **Winter Car Maintenance & Repair** and **Summer Car Maintenance & Repair**.
- Include all eight client-listed topics in each group; preserve the exact inventory in Appendix A.
- Explain each concern in short customer-friendly language: what a driver may notice, the service area involved, and how to contact the workshop.
- Link relevant topics to an enquiry with the selected concern where useful.
- Make the topics searchable/crawlable text rather than text baked into an image.
- Avoid presenting a symptom description as a confirmed diagnosis. Mechanical explanations should be reviewed by the workshop.

This is both a service-discovery request and a future SEO content opportunity.

### R7 — Show both branch locations as embedded maps

**Evidence:** Audio 10; **8:29:35–37 PM** forwarded location links; the user's direct instruction to use a full Google map instead of just a Maps link.

**Current source:** branch photographs, written addresses, and generated Google Maps search links. No embedded maps.

**Required change:**

- Add a usable, responsive Google Maps embed for each branch on the existing locations page.
- Bind the embed and directions action to the supplied business location/pin, rather than relying only on a free-text address search.
- Keep the written address, phone, WhatsApp, and an “Open in Google Maps”/directions fallback.
- Keep Riyadh first and Lala Musa visible as a second branch.
- Use a meaningful frame title and ensure map frames fit narrow screens.
- Once the supplied pin is verified, update the central branch data and any affected structured data, contact copy, and metadata consistently.

**Client-supplied locations:**

- [Saudi shop location](https://maps.app.goo.gl/wDcDp5qYmFY6GQ2o7?g_st=iwb)
- [Lalamusa shop location](https://maps.app.goo.gl/WmaURN5fctG5jy96A?g_st=iwb)

**Critical conflict:** Image 3 says **Riyadh Al Naseem**; current source says **As Saadah**. Do not infer a relocation from a promotional image. Confirm the correct district/address against the owner and supplied pin.

### R8 — Add real Arabic Google reviews

**Evidence:** Audio 10 explicitly requests the Arabic reviews already written on Google.

**Current source:** no customer-review display or integration.

**Required change:**

- Add a reviews area using genuine reviews from the correct branch listing.
- Retain original Arabic wording and display available attribution, rating, date, and a source link.
- Keep reviewer content distinct from the workshop's own marketing claims.
- Choose between owner-provided review material and a suitable authorized integration once the listing and desired update method are known.
- Confirm whether the request covers Saudi reviews only or reviews for both branches.
- Do not fabricate review text, counts, average ratings, or claim that all reviews have been imported without verifying that coverage.

No review dataset or screenshots of individual reviews were supplied here. The requested Google review content is therefore still an input dependency.

### R9 — Correct Pakistan branch spelling consistently

**Evidence:** **4:46:20 PM** asks for a Lalamusa spelling correction. Image 2 displays **Lala Musa, Pakistan**.

**Current source:** predominantly **Lalamusa**.

**Required change:** confirm the preferred display spelling; **Lala Musa** is supported by the new reference image, but the chat does not explicitly spell out the correction. Apply the selected spelling across page copy, footer, gallery captions, form choices, translated text, SEO descriptions, and business data.

Internal identifiers and existing links do not need to change solely because the display spelling changes.

### R10 — Add the supplied YouTube presence

**Evidence:** **8:43:37–47 PM** identifies the client's YouTube channel.

**Current source:** TikTok link only.

**Required change:** add the supplied channel link to the relevant social/contact area:

[Zain Pakistani — YouTube Shorts](https://www.youtube.com/@ZainPakistani-l8b/shorts)

A video grid or embedded Shorts section is optional; the conversation supplies the channel, but does not explicitly request that larger feature.

## 4. How to use the three images

### Image 1 — Owner promotional poster

Provides an owner-led marketing direction, AC/tuning/mechanical service categories, Saudi/Pakistan references, and a “Founder & Auto Expert” label.

Use it to understand the requested identity and portrait treatment. Do not automatically convert its credentials or depicted premises into factual website claims. Obtain the owner-approved portrait and wording.

### Image 2 — White/blue website mockup

The clearest direct interface reference: a light header, contact action, large business name, owner on one side, car on the other, service icons, and both branches.

It also supplies contact numbers that match current source after international formatting:

- Saudi: 0575632860 → +966 57 563 2860.
- Pakistan: 03137500356 → +92 313 750 0356.

This supports retaining the current numbers, while still having the owner confirm them for publication.

### Image 3 — White/blue Arabic promotional layout

Reinforces the light palette, large bilingual branding, four service categories, and prominent contact action. It introduces the **Al Naseem** location conflict and a different slogan/Arabic treatment.

Use it as supporting visual guidance. It does not establish that every embedded text line overrides the exact slogan sent in the chat.

**Portrait/car handling:** Audios 3–4 permit discussing an AI-enhanced portrait; Audio 7 says the client will provide his photo and requests the shown car arrangement. Select the final approved portrait and usable car artwork. Keep generated promotional imagery separate from documentary workshop/team gallery photos. Do not publish a generic generated garage as evidence of the actual premises.

## 5. What should remain

No new request explicitly removes:

- Arabic as the default language, with English and Urdu available.
- Separate home, services, enquiry, locations, story, and gallery pages.
- Saudi/Riyadh as the primary market.
- Direct WhatsApp contact and the enquiry draft flow.
- Useful real workshop, owner, team, and equipment photography.
- The localized URL and metadata foundation already present in source.
- Mobile responsiveness and accessible navigation.

Preserve these while updating the presentation and service content.

## 6. Decisions and inputs still needed

### Needed to finalize the design/content

1. Exact final English business-name styling and Arabic brand line.
2. Which reference composition is preferred, including whether to use yellow accents.
3. Final owner portrait: supplied original, approved AI-enhanced version, or one of the attached composites.
4. Final logo variant for the new blue/white direction. The current regenerated silver/lime logo follows the previous palette; the new references show a different car/snowflake identity.
5. Correct Saudi district, street address, and verified business map pin.
6. Preferred Pakistan spelling: Lala Musa or Lalamusa.
7. Actual Arabic review content/source and whether to cover one or both branches.
8. Branch-specific availability of the newly requested mechanical/seasonal services.
9. Meaning of the “bottom writing” relocation in Audio 7.

### Launch coordination, separate from website design

The export discusses Vercel deployment and possible .sa/.com domains, but it does not prove a finalized domain purchase or completed payment. A Vercel preview URL was shared in the conversation; live deployment status was not checked for this report.

Payment promises, revision-window discussion, and domain-connection conditions belong to project coordination. They are not website content and do not authorize automatic site removal or other account actions. No domain price, registration requirement, or payment settlement has been independently verified here.

## 7. Suggested implementation order

1. Resolve the small set of identity/location/asset conflicts together.
2. Produce one responsive white/blue homepage revision using the selected reference, exact slogan, larger type, and approved portrait/car composition.
3. Extend the service page with mechanical, winter, and summer content; update enquiry choices and all translations.
4. Add verified embedded branch maps, consistent location wording, and YouTube link.
5. Add the approved reviews with attribution and source links.
6. Update affected metadata, structured data, logo/icon/sharing artwork, and any sitemap entries introduced by new pages.
7. Review desktop and phone layouts in all three languages, all 26 requested list entries, map destinations, review text, and contact routes before deployment.

## Appendix A — Exact service inventory supplied in the export

There are **26 list entries** across three groups. Some topics overlap; this is not a claim of 26 distinct repair capabilities.

### Winter Car Maintenance & Repair — 8 entries

1. Weak Battery & Starting Problems
2. Engine Hard Starting & No Start Issues
3. Diesel Glow Plug Problems
4. Car Heater Not Working
5. Engine Overcooling & Thermostat Issues
6. Coolant Leakage & Low Coolant Level
7. Windshield Defogger & Demister Problems
8. Weak Battery Charging & Alternator Issues

### Summer Car Maintenance & Repair — 8 entries

1. Car AC Cooling Problems
2. AC Compressor & Condenser Issues
3. Engine Overheating Problems
4. Radiator & Cooling Fan Problems
5. Coolant Leakage & Cooling System Repair
6. Weak Battery & Charging Problems
7. AC Gas Leakage & Refilling
8. AC Filter & Evaporator Cleaning

### Mechanical Repair & Maintenance — 10 entries

1. Engine Repair & Maintenance
2. Transmission & Gearbox Repair
3. Suspension & Shock Absorber Repair
4. Brake System Repair & Maintenance
5. Radiator & Cooling System Repair
6. Steering System Repair
7. Engine Oil & Filter Replacement
8. Belt & Hose Replacement
9. Water Pump & Thermostat Replacement
10. General Mechanical Inspection

## Appendix B — Audio transcript coverage

- **Audio 1:** positions the current work as a starting point and requests iterative improvement. Payment discussion does not add a website feature.
- **Audio 2:** premium first-screen presentation, bigger/bolder English/Arabic content, and a forthcoming photograph.
- **Audio 3:** asks about use of an AI-enhanced portrait.
- **Audio 4:** duplicates Audio 3; no additional scope.
- **Audio 5:** winter/summer problem grouping and useful explanatory content for visitors searching by symptoms.
- **Audio 6:** dedicated mechanical/engine work area in addition to AC and auto-electrical work.
- **Audio 7:** reference-led interface, prominent business name, top contact option, car arrangement, owner's photo, and an ambiguous bottom-text placement request.
- **Audio 8:** explicitly white/light presentation, larger typography, and prominent English/Arabic business/service wording.
- **Audio 9:** requests care with the initial revision process; no separate feature specification.
- **Audio 10:** larger fonts, both branch locations, and existing Arabic Google reviews.

**Recommended next revision scope:** light/blue homepage + larger typography + exact bilingual slogan + approved owner/car assets + expanded services + branch map embeds + genuine reviews + location/name consistency + YouTube link.
