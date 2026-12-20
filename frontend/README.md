# Ladakh Voyages — React frontend clone (v3)

Complete reconstruction of the six supplied public pages using React 19, Vite 6, original compiled Tailwind utility/theme CSS, original SVG markup, and 14 supplied photographs. All pages use local assets and client-side navigation. No saved Next.js runtime or analytics scripts are executed.

## Run locally

Use Node.js 20 or 22 and npm.

```bash
npm install
npm run dev
```

Open http://localhost:5173. To create and preview the production build:

```bash
npm run build
npm run preview
```

Deploy `dist/` with an SPA fallback to `index.html` for non-file requests. A Vercel rewrite configuration is included.

## Pages

| Path | Coverage |
| --- | --- |
| `/` | Homepage, quote form, services, destinations, gallery, testimonials |
| `/destinations` | Six destination sections with highlights and travel information |
| `/services` | Original hero, sticky category navigation, six full service descriptions, 36 feature items and CTA |
| `/homestay/gonay-manor` | Original homestay sections, rooms, amenities, gallery, booking form and map |
| `/about` | About, history, values, team and CTA |
| `/contact` | Contact information, form and map |

The user confirmed the five separate destination detail URLs and `/privacy` and `/terms` return 404 on the original site. Destination links now navigate to corresponding sections on `/destinations` instead. Direct visits to unknown routes and the two policy links display a neutral local not-found view; no policies or missing original designs were invented. This is a client-side not-found UI, not an HTTP 404 status from the static host.

## Source structure

- `src/pages`: page-specific editable JSX and section functions, `services.js` (service content), metadata and NotFound.
- `src/components`: shared header, footer, floating actions, homepage sections, demo forms and gallery dialog.
- `src/styles`: original compiled CSS plus small overrides for fonts, selects, galleries, anchor scrolling and sticky controls.
- `public/images`: original travel and Gonay Manor photographs.
- `src/App.jsx`: browser History API navigation, page titles and anchor scrolling.

## Behavior and limitations

- Forms validate locally and simulate submissions; they do not transmit, persist, or deliver personal data. Demo labels appear before submission. No backend, email, booking engine, or admin dashboard is included, as requested.
- The original saved Radix dropdowns are recreated with native selects; the gallery overlay uses a native dialog. These controls may look different from the original.
- Original font binaries were not in the downloads. Fontsource npm dependencies supply the same two font families (Plus Jakarta Sans and Playfair Display).
- The services sticky navigation is positioned below the fixed header. Original destination links are repaired as described above. Floating buttons have spacing adjustments to avoid overlap.
- Google Maps embeds and external contact links require internet access. Phone, email, WhatsApp, and social URLs are retained from the original site; verify the real business contact details, claims, image rights and policy text before public deployment. Some contact details look like placeholders.
- All 28 JavaScript/JSX files passed TypeScript syntax transpilation; relative imports and image paths were checked, and the service photo bytes match the uploaded assets. The npm registry was inaccessible in the creation environment, so dependency installation, full Vite build, browser visual comparison and interaction testing were not performed. Run the commands above locally to test.
