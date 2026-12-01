# hangoutech.com

Marketing site for Hangoutech, a software development company from Walajapet, Tamil Nadu. We also build our own
products, [Gaadi Tracker](https://gaaditracker.in/) and [DostXpress](https://dostxpress.com/).

## Run it

```bash
npm ci
npm start        # http://localhost:3000
npm run build    # production build in ./build
```

Pushing to `master` builds the site and deploys it to GitHub Pages (`.github/workflows/deploy.yml`).
CI builds with `CI=true`, so lint warnings fail the deploy. Keep the build warning-free.

After the build, `scripts/prerender-routes.js` (npm `postbuild`) writes `build/<route>.html` for every
route, each with that page's own title, description and canonical tags. GitHub Pages serves `/services`
from `services.html` with HTTP 200, so search engines index deep links properly. Unknown URLs still fall
back to `404.html`. **When you add a route in `src/App.js`, add it to `ROUTES` in that script and to
`public/sitemap.xml`.** Industry pages in `src/data/industries/` are picked up automatically.

## Where things live

| Path | What |
| --- | --- |
| `src/styles/global.scss` | Design tokens (colours from the logo, type scale), buttons, layout helpers |
| `src/components/motion.js` | Animation primitives: `Reveal`, `Stagger`, `SplitWords`, `Mark` (highlighter), `Scribble` (hand-drawn strokes), `Counter` |
| `src/components/` | Header, Footer, CTA band, page hero, accordion, product UI mocks |
| `src/data/site.js` | Contact details, stats, industries, services, process, products |
| `src/data/industries/*.js` | Content for each `/industries/:slug` page |
| `src/data/cases.js`, `careers.js`, `techstack.js` | Case studies, job openings, tech stack |
| `src/pages/` | One folder per route |

Most copy changes only touch `src/data/`.

## Type and colour

- Display: Sora · Body: Manrope · Labels: IBM Plex Mono · Handwritten notes: Kalam (all Google Fonts)
- Ink `#121A2C`, paper `#F5F6F9`, and the four logo colours: blue `#3360D6`, red `#DC3D2E`, yellow `#F6A821`, green `#1F8A4D`

Animations respect the visitor's reduced-motion setting.
