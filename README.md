# Reading Sphere Abhyasika — Official Website

A modern, responsive single-page website for **Reading Sphere Abhyasika**, a self-study library in Alandi, Pune. Built to help students discover the space, understand its facilities, find the library and send an admission enquiry.

**Focus • Learn • Succeed**

---

## Overview

The site presents the library as a calm, premium study destination: individual desks, reliable Wi-Fi, CCTV security and long opening hours (6:00 AM – 11:00 PM, 7 days a week). It is designed mobile-first and works well on phones, tablets and desktops.

Everything that changes regularly — address, phone numbers, opening hours, facilities, gallery images and contact copy — lives in one file: `src/data/site.js`.

## Features

- Sticky navigation with active-section highlighting and a mobile hamburger menu
- Premium hero section with admission badge, Marathi tagline, opening hours and CTAs
- About section with a photo collage and key highlights
- 11 facility cards with icons and hover effects
- Responsive gallery with keyboard-accessible lightbox
- Opening hours section
- Google Maps embed using the address (no API key required)
- Admission enquiry form with:
  - required-field validation
  - Indian 10-digit mobile validation (accepts `+91` and leading `0`)
  - inline, screen-reader-friendly error messages
  - sending / success / error / WhatsApp-fallback states
  - honeypot spam protection
- Click-to-call and WhatsApp links for both contact numbers
- Floating WhatsApp button, mobile call button and scroll-to-top button
- Smooth scrolling, subtle scroll-reveal animations and reduced-motion support
- SEO title, description, Open Graph and Twitter metadata
- Schema.org `Library` structured data
- Optional Google Analytics 4 (only loads when configured)
- No UI framework or CSS framework runtime — fast and lightweight

## Tech stack

- [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- Modern hand-written CSS with custom properties (no Tailwind required)
- [Lucide React](https://lucide.dev/) icons
- Google Fonts: Plus Jakarta Sans + Noto Sans Devanagari (Marathi)
- [Formspree](https://formspree.io/) (optional) for form delivery
- Google Maps embed (no API key)

## Quick start

**Requirements:** Node.js 18 or newer (Node 20+ recommended) and npm.

```bash
npm install
npm run dev
```

Open the printed local URL (normally `http://localhost:5173`).

### Available scripts

| Command           | What it does                                      |
| ----------------- | ------------------------------------------------- |
| `npm run dev`     | Start the Vite development server with hot reload |
| `npm run build`   | Create an optimized production build in `dist/`   |
| `npm run preview` | Preview the production build locally              |

Before going live, always run `npm run build` once and check the preview with `npm run preview`.

## Project structure

```text
reading-sphere-website/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── images/                 # All placeholder photography
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Facilities.jsx
│   │   ├── Gallery.jsx
│   │   ├── Hours.jsx
│   │   ├── Location.jsx
│   │   ├── Contact.jsx
│   │   ├── EnquiryForm.jsx
│   │   ├── Footer.jsx
│   │   ├── FloatingActions.jsx
│   │   ├── Logo.jsx
│   │   ├── Reveal.jsx
│   │   └── SectionHeading.jsx
│   ├── data/site.js            # ← main content configuration
│   ├── lib/
│   │   ├── analytics.js
│   │   ├── form.js
│   │   └── icons.js
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css              # ← design tokens and all styling
├── .env.example
├── index.html                  # SEO / Open Graph metadata
├── vite.config.js
└── package.json
```

## Customizing the content

### Library details, facilities and hours

Edit **`src/data/site.js`**:

- `site.name`, `site.tagline`, `site.marathiTagline`
- `site.phones` — then all call/WhatsApp links update everywhere
- `site.address.lines` — used in the location section and footer
- `site.address.query` / `VITE_MAP_QUERY` — the Google Maps search query
- `site.hours` — opening time, closing time and availability
- `facilities` — title, description and Lucide icon name
- `gallery` — image path, alt text and caption
- `aboutHighlights`, `admissionSteps`, `heroHighlights`

Icons are registered in `src/lib/icons.js`. To add a new facility icon, import it there from `lucide-react` and reference its name in `facilities`.

### Colours and typography

All design tokens are at the top of **`src/styles.css`**:

```css
--navy-900: #071a3d;
--blue: #1f5bd8;
--blue-700: #1545ad;
--gold: #f4b62a;
```

Changing these updates buttons, links, icons, gradients and accents across the whole site. Fonts are loaded in `index.html`.

## Replacing the placeholder images

All photos are local files in **`public/images/`** and are licensed placeholder photos (see credits at the end). Replace the files with real library photographs, keeping the same file names, and the site will pick them up automatically.

| File                         | Where it appears            | Recommended crop |
| ---------------------------- | --------------------------- | ---------------- |
| `hero.jpg`                   | Hero (large image)          | 1200 × 1400 portrait |
| `about.jpg`                  | About (main image)          | 1000 × 1200 portrait |
| `gallery-details.jpg`        | About (small inset image)   | 1000 × 750 landscape |
| `gallery-interior.jpg`       | Gallery (large tile)        | 1600 × 1200 landscape |
| `gallery-desks.jpg`          | Gallery (tall tile)         | 1000 × 1300 portrait |
| `gallery-lighting.jpg`       | Gallery (tall tile)         | 1000 × 1300 portrait |
| `gallery-reading.jpg`        | Gallery (wide tile)         | 1600 × 1200 landscape |
| `gallery-lounge.jpg`         | Gallery (small tile)        | 1000 × 1000 square |
| `gallery-shelves.jpg`        | Gallery (small tile)        | 1000 × 1000 square |

**Tips**

1. Export photos at a reasonable size and compress them (for example with [Squoosh](https://squoosh.app/)). Aim for under ~250 KB each.
2. Keep the `.jpg` file names. If you switch to `.webp`, update the matching path in `src/data/site.js` and `src/components/About.jsx`.
3. Update the `alt` text for each gallery image in `src/data/site.js` so it describes the real photograph.
4. Below-the-fold images are already lazy-loaded; the hero image loads with high priority.

## Configuring the admission enquiry form

The form is fully built and validated, but it needs somewhere to send enquiries. Choose one:

### Option A — Formspree (recommended, free tier)

1. Create a free account at [formspree.io](https://formspree.io/).
2. Create a new form, for example **Reading Sphere Admission Enquiry**.
3. Copy its endpoint — it looks like `https://formspree.io/f/abcdwxyz`.
4. Create a local `.env` file:

   ```bash
   cp .env.example .env
   ```

5. Set the endpoint in `.env`:

   ```dotenv
   VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/abcdwxyz
   ```

6. Restart `npm run dev` (Vite reads env files at startup).
7. Submit a test enquiry and confirm it appears in the Formspree dashboard.

On your host (Vercel, Netlify, etc.), add `VITE_FORMSPREE_ENDPOINT` in the project's environment variables and redeploy. Vite embeds `VITE_*` values at build time, so a redeploy is required after changing them.

Then, in Formspree:

- Add your site's domain to the allowed domains.
- Enable email notifications for the address that should receive enquiries.
- Check the Formspree spam settings if a test submission does not arrive.

**Security note:** a Formspree form endpoint is public by design and is not a secret. Never put Formspree API keys, GitHub tokens or other passwords in a `VITE_*` variable — every `VITE_*` value ends up in the public browser bundle. `.env` is gitignored.

### Option B — WhatsApp fallback (works with no backend)

If no endpoint is configured, the form does **not** pretend to send anything. On submit it validates the details and opens WhatsApp with a pre-filled enquiry to `7066205595`, asking the visitor to press send. The form clearly explains this on screen and in the README. This is a real, working enquiry path with zero backend cost.

### Option C — another form service

Replace the `fetch` call in `src/components/EnquiryForm.jsx` with your provider's endpoint (for example Web3Forms or Basin). Keep the existing validation and status handling. Do not remove the honest error/fallback states.

## Google Maps

The map uses a keyless Google Maps embed with the address as the search query — no coordinates are invented and the pin is not claimed to be verified.

- The query comes from `site.address.query` in `src/data/site.js`.
- To point the map at an exact location, set `VITE_MAP_QUERY` in `.env`, for example your verified Google Business Profile name or a full address.
- The **Get Directions** links use the same query and open Google Maps directions.
- Once the library has a verified Google listing, use that listing's name/address for the most accurate pin.

## Optional analytics

Set `VITE_GA_MEASUREMENT_ID` in `.env` (for example `G-XXXXXXXXXX`) and redeploy. No analytics script is loaded when the variable is empty.

To use a different analytics provider, edit `src/lib/analytics.js`.

## SEO and social sharing

Before publishing, update in **`index.html`**:

- the production URL in a canonical tag, if you add one
- `og:image` and `twitter:image` to an absolute URL (for example `https://your-domain.com/images/hero.jpg`) — some social platforms require absolute image URLs
- `og:url` once the final domain is known
- the sitemap line in `public/robots.txt` once a sitemap exists

The page already includes a descriptive title, meta description, Open Graph/Twitter tags and `Library` structured data (name, address, phone numbers and opening hours). No fake GPS coordinates or ratings are included.

## Deployment

The output is a static site (`dist/`), so it can be hosted for free on Vercel, Netlify, Cloudflare Pages or GitHub Pages.

### Vercel

1. Push the repository to GitHub.
2. In Vercel, **Add New → Project** and import the repository.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Add `VITE_FORMSPREE_ENDPOINT` (and optionally `VITE_GA_MEASUREMENT_ID`) under **Environment Variables**.
5. Deploy.

### Netlify

1. Import the repository in Netlify.
2. Build command: `npm run build`; publish directory: `dist`.
3. Add the same environment variables under **Site configuration → Environment variables**.
4. Deploy.

### GitHub Pages (optional)

GitHub Pages serves the site from a sub-path (`/reading-sphere-website/`), so set Vite's `base` before building:

```js
// vite.config.js
export default defineConfig({
  base: "/reading-sphere-website/",
  plugins: [react()],
});
```

Then run `npm run build` and publish the `dist/` folder using GitHub Actions or a tool such as `gh-pages`. If you later use a custom domain, remove `base` again. Vercel/Netlify need no base path.

## Accessibility and performance notes

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), a skip link and visible focus styles
- Every form input has a label, error text is announced, and feedback uses `aria-live`
- The gallery lightbox supports `Esc`, arrow keys and focus trapping/restoration
- Decorative graphics are hidden from assistive technology; informative images have alt text
- `prefers-reduced-motion` disables smooth scrolling and reveal animations
- Images are lazy-loaded below the fold; the production CSS/JS bundle is small (no component library)
- Tested with the production build at mobile (390 px), tablet (820 px) and desktop (1440 px) widths

## Photo credits

The temporary photos were downloaded from [Unsplash](https://unsplash.com/) and are used under the [Unsplash License](https://unsplash.com/license). They are placeholders and should be replaced with photographs of the actual library before launch. Original image CDN references:

- `photo-1550399105-c4db5fb85c18`
- `photo-1524758631624-e2822e304c36`
- `photo-1497366811353-6870744d04b2`
- `photo-1523240795612-9a054b0db644`
- `photo-1456513080510-7bf3a84b82f8`
- `photo-1497366754035-f200968a6e72`
- `photo-1521587760476-6c12a4b040da`
- `photo-1507842217343-583bb7270b66`
- `photo-1434030216411-0b793f4b4173`

## Content & ownership

All Reading Sphere Abhyasika branding, copy, address, phone numbers and future photographs belong to Reading Sphere Abhyasika. The code was built as a custom project for the library.

---

Built for focused minds. **Focus • Learn • Succeed.**
