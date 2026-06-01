# Counterside — Marketing Website

A one-page marketing website for **Counterside**, a senior independent marketing consultancy.
Built with Next.js 14+ (App Router), TypeScript, Tailwind CSS v4, and Framer Motion.

---

## Running locally

```bash
# Install dependencies
npm install

# Copy the env example and fill in your values
cp .env.local.example .env.local

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
# Production build check
npm run build
npm run start
```

---

## Where every [PLACEHOLDER] lives

| Placeholder | File | Description |
|---|---|---|
| `[HEADSHOT PLACEHOLDER]` | `src/components/About.tsx` | Replace the div with an `<Image>` tag pointing to a real photo |
| `[Surname TBC]` | `src/components/About.tsx` | Update `Gabe [Surname TBC]` to the founder's full name |
| `[Surname and LinkedIn URL to be confirmed]` | `src/components/About.tsx` | Remove this disclaimer line once confirmed |
| `[PLACEHOLDER]` LinkedIn link | `src/components/About.tsx` | Update `href="#"` to the real LinkedIn profile URL |
| `[PRICE PLACEHOLDER — pricing TBC]` | `src/components/GrowthAudit.tsx` | Replace `£X,XXX` with actual price |
| `[PRICE PLACEHOLDER — pricing TBC]` | `src/components/FAQ.tsx` | Same — FAQ answer for pricing question |
| `[TURNAROUND PLACEHOLDER]` | `src/components/FAQ.tsx` | Replace `[X] weeks` with actual turnaround time |
| `[EMAIL PLACEHOLDER]` | `src/components/Footer.tsx` | Replace with real contact email address |
| `[URL PLACEHOLDER]` LinkedIn | `src/components/Footer.tsx` | Replace with real LinkedIn company/profile URL |
| `[Legal entity name TBC]` | `src/components/Footer.tsx` | Replace with registered company name |
| `[Registered company details TBC]` | `src/components/Footer.tsx` | Replace with full registered company details |
| `Privacy Policy` | `src/app/privacy/page.tsx` | Draft and replace the placeholder content |
| `Cookie Notice` | `src/app/cookies/page.tsx` | Draft and replace the placeholder content |
| Testimonials | `src/components/Testimonials.tsx` | See "How to add testimonials" below |

---

## Environment variables

Copy `.env.local.example` to `.env.local` and fill in:

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_BOOKING_URL` | Full URL for the booking/scheduling link (Cal.com, Calendly, etc.) |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Contact form POST endpoint (Formspree, etc.) — not yet wired to a form component |

All "Book a Growth Audit" CTAs link to `NEXT_PUBLIC_BOOKING_URL` with a `'#'` fallback.

---

## How to swap the "Counterside" name token

If you rename the brand, do a project-wide find-and-replace:

```bash
# Find everywhere "Counterside" appears
grep -r "Counterside" src/ --include="*.tsx" --include="*.ts" -l
```

Files that reference the brand name:
- `src/app/layout.tsx` — metadata title, description, OG tags
- `src/components/Nav.tsx` — logo
- `src/components/Footer.tsx` — brand line

---

## How to add testimonials

Testimonials are built but hidden. To show them:

1. Open `src/app/page.tsx`
2. Find the line:
   ```tsx
   {false && <Testimonials />}
   ```
3. Change it to:
   ```tsx
   <Testimonials />
   ```
4. Open `src/components/Testimonials.tsx` and replace the three `[PLACEHOLDER]` entries with real testimonial data.

---

## Adding a new page (e.g. /audit or /about)

1. Create a new directory: `src/app/audit/` (or `src/app/about/`)
2. Add a `page.tsx` file. Use the privacy page stub as a template:
   ```tsx
   import Nav from "@/components/Nav";
   import Footer from "@/components/Footer";

   export const metadata = { title: "..." };

   export default function AuditPage() {
     return (
       <>
         <Nav />
         <main id="main-content" className="pt-32 pb-24 px-6 lg:px-8 bg-paper">
           {/* Your content */}
         </main>
         <Footer />
       </>
     );
   }
   ```
3. Add a link to `Nav.tsx` if it needs to appear in navigation.

---

## Design system quick reference

**Colours** (CSS variables, also available as Tailwind tokens):

| Token | Value | Use |
|---|---|---|
| `--paper` | `#F7F4EF` | Page background |
| `--ink` | `#1A1714` | Headings, body text |
| `--ink-muted` | `#6B6258` | Secondary text |
| `--hairline` | `#E3DCD0` | Borders, rules |
| `--accent` | `#C2591A` | CTAs, key emphasis |
| `--accent-hover` | `#A8480F` | Button hover state |
| `--pine` | `#1F3A36` | Inverted sections, footer |
| `--paper-on-pine` | `#F2EFE8` | Text on pine background |

**Fonts:**
- `font-display` (Fraunces) — headings and display text
- `font-body` (Hanken Grotesk) — body copy and UI text
- `font-label` / `overline` class (JetBrains Mono) — labels, overlines, captions

---

## Deployment to Vercel

1. Push the branch to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel will auto-detect Next.js — accept the defaults.
4. Under **Environment Variables**, add:
   - `NEXT_PUBLIC_BOOKING_URL`
   - `NEXT_PUBLIC_FORM_ENDPOINT`
5. Deploy.

For subsequent deploys, push to the branch and Vercel will deploy automatically (or set up a Production branch in Vercel settings).

---

## Project structure

```
src/
  app/
    globals.css          — CSS variables, base styles, Tailwind import
    layout.tsx           — Root layout, font loading, metadata
    page.tsx             — Home page — imports and renders all sections
    privacy/page.tsx     — Privacy policy stub
    cookies/page.tsx     — Cookie notice stub
  components/
    Nav.tsx              — Sticky nav with scroll-progress bar, mobile menu
    Hero.tsx             — Hero section with animated reveal
    Problem.tsx          — Pain point cards
    Wedge.tsx            — "Both sides of the table" — inverted pine section
    GrowthAudit.tsx      — Audit details, what I look at, what you get
    HowItWorks.tsx       — Three-step process
    WhoItsFor.tsx        — Fit / not-fit two-column section
    About.tsx            — Founder bio with headshot placeholder
    FAQ.tsx              — Accordion FAQ
    FinalCTA.tsx         — Final call-to-action — inverted pine section
    Footer.tsx           — Footer with links and disclaimer
    Testimonials.tsx     — Testimonial cards (hidden — see above to enable)
  lib/
    animations.ts        — Framer Motion variants and reduced-motion helpers
```
