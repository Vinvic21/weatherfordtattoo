# Weatherford Tattoo Co. website

React 18 + Vite 5, plain CSS (claymorphism), no routing and no extra UI libraries.
Single page with anchor navigation, so it loads directly on any static host.

## Run locally
```bash
npm install
npm run dev        # development server
npm run build      # production build into dist/
npm run preview    # serve dist/ locally
```

## Deploy (Vercel or Cloudflare Pages)
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Environment variables: none
- No redirects or rewrites are needed (there is no client-side routing).

## After deployment
1. Open the live HTTPS URL and check the page, every nav link, the tel: link and the images.
2. Add the canonical tag to `index.html`: `<link rel="canonical" href="https://YOUR-DOMAIN/" />`
   and, optionally, `"url": "https://YOUR-DOMAIN/"` in the JSON-LD. Add `og:url` too.
3. Optional `public/sitemap.xml` (one URL, the homepage) and a `Sitemap:` line in `robots.txt`.
4. Add the site in Google Search Console and verify ownership (DNS record or HTML tag).
5. In the Google Business Profile, add the URL under Website. Google decides on approval.

## Business details to verify with the owner
- Authorisation to publish this as the official website, and to use all photos (client tattoos, the interior photo).
- Styles and piercing are inferred from the portfolio photos and listing; confirm the list in `src/data/businessInfo.js`.
- Hours and the walk-in/appointment line come from the Maps listing and owner post; holiday hours may differ.
- Only a Facebook page was supplied, so no Instagram link is shown. No email was supplied, so there is no email link or contact form.
- Photos left out on purpose: the studio-station photo shows a poster with a different phone number, and the forearm photo shows personal names. Add them only if the owner agrees.
- Artist names mentioned in reviews are not used; add a team section if the owner supplies names.
- Photos are low resolution; replace with originals in `public/images/` for sharper results.

## Edit content
All business facts, services and gallery items live in `src/data/businessInfo.js`.
The JSON-LD in `index.html` must be kept in step with that file by hand.
