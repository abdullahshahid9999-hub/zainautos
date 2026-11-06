# Vercel launch handoff

## Completed in the code

- Arabic, Urdu, and English have separate crawlable URLs: `/ar`, `/ur`, `/en`, and their six subpages, including reviews.
- Original unprefixed links redirect permanently to Arabic. Internal navigation retains the selected language.
- Each page has translated titles/descriptions, a canonical URL, reciprocal language alternatives, and Arabic as the default alternative.
- Sitemap includes all 21 localized pages when public indexing is enabled. Preview builds are excluded from indexing.
- Structured data describes the two workshops using existing addresses and phone numbers, with Riyadh first. No ratings, hours, prices, or guarantees were invented.
- Social sharing image, favicon, keyboard skip link, and basic response headers are included.

## Emergency contact update — 3 November 2026

New localized emergency forms collect vehicle, problem and location details, prepare a WhatsApp message for the selected workshop, and provide a direct call link. Location may be typed or added through the optional current-location button. Permission is requested only when the visitor selects that button. The website does not store these details or automatically send messages. Keep `geolocation=(self)` in the Permissions-Policy header for this feature; production must use HTTPS.

The sitemap now includes 24 localized pages when indexing is enabled. Deploy this revision to Vercel to make the feature available on zainautos.com.

## Deploy on Vercel

1. Import the project into Vercel. If importing the parent workspace, select `Zain CAR AC & Tuning Center` as Root Directory.
2. Use the Next.js framework preset, Node.js 22, `npm ci` for installation, and `npm run build` for the build. Let Vercel manage output and startup; this is not a static export.
3. Until the domain is chosen, leave `SITE_URL` unset and `SITE_INDEXABLE=false`. The preview remains usable but requests no indexing.
4. Add the finalized domain in Vercel, configure its DNS, and select a single preferred HTTPS hostname. Redirect the other hostname to it through Vercel.
5. Set Production environment variables: `SITE_URL=https://your-final-domain` (the actual hostname, no path), and `SITE_INDEXABLE=true`. Leave previews at false. Redeploy after changing these settings.
6. Optionally set `GOOGLE_SITE_VERIFICATION` to the Search Console verification token before redeploying. DNS verification is also possible.
7. Verify `/robots.txt` allows crawling; `/sitemap.xml` lists 21 URLs on the final hostname; page canonicals and social previews use that hostname. Submit the sitemap in Google Search Console.
8. Check the live mobile homepage, all languages, directions, phone links, and both WhatsApp drafts. Measure live performance after deployment.

`npm run check:launch` validates final domain/indexing settings locally after adding them to `.env.local`. It should fail before those real values exist. Never put Vercel tokens or account credentials in the repository.

## Client confirmation and maintenance

Confirm the published phone numbers, addresses, service wording, photo permissions, and Arabic/Urdu translations with the owner before public release. The code uses the supplied business data; this does not independently verify that data.

The site opens WhatsApp drafts; it does not store enquiries or confirm appointments. No analytics or advertising trackers were added. Keep dependencies maintained and rebuild/redeploy after changes. Domain registration, DNS, Vercel account ownership, and Search Console access remain with the client.

Future SEO can add useful, owner-approved service pages and local content using the existing route, translation, and metadata helpers. Rankings are not guaranteed.
