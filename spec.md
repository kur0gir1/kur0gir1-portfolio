# kur0gir1 | Gilbert Lerion

**Living development specification · 14 December 2026**

This file is the single source of truth for the portfolio. The [planning brief](https://chatgpt.com/space/page_66691a1c8c588191ad6d2ca66c02ea32) records the original discussion. Read this file before development. Update decisions, content, checks and outstanding work here in the same change as the implementation. Mark a task complete only after verification. Never publish the spec or the original CV as a site asset.

## Goal and audience

Help hiring teams see how Gilbert Lerion works as a **Full-Stack & Creative Developer**. They should be able to identify his role immediately, inspect a specific contribution, share a project link and download his résumé or contact him without waiting for animation. Use kur0gir1 as the brand and browser title identity. Write with confidence, creativity and a little mystery. Make credits and outcomes concrete.

## Navigation and content

Use a continuous parallax homepage at / in this order. Navigation links reach About, Work, Contact and the PDF. Open external destinations and the résumé PDF in a new tab. Keep portfolio routes and section links in the current tab. Email uses the visitor’s mail handler. A skip link and visible keyboard focus must survive every transition. Suppress the default mobile tap flash. Use mint selection with dark ink and a one-pixel shadow, respecting forced colors.

1. Hero. Center Gilbert Lerion in solid white over monochrome dither waves at 85% opacity. Apply the same opacity to the static fallback. Keep the role in clean, solid lettering.
2. About. The hero’s “Scroll to explore” link leads here. Lead with the full-width “I write code” manifesto. Pair the original Bacolod introduction with a cutout on a soft radial background. Preserve facial detail with light dithering and keep the stronger pattern on the shirt. Retain the Assetory and Bingo examples. As visitors scroll, fill the gray letters with white from left to right in reading order. Reverse the fill on upward scroll.
3. Selected Work. Arrange seven linked cards in two desktop rows of three and four. Use a wide first card on tablets and a compact single column on phones. Show the logo and unique dither pattern in grayscale at rest. Reveal project colors on hover or keyboard focus. Generate the transparent patterns with `node tools/card-patterns.mjs`. Render each technology as a separate wrapping pill. Show each original logo, project name, short description and stack without interaction. Keep text undithered. Each card opens the full case study with role and credits. Preserve the featured order without inventing dates.
4. See more work. Expand five additional projects below the grid and restore the open state when returning from Bingo. Use text-only desktop links without hover previews. Keep fixed, centered thumbnails at 680 px and below. Support touch and keyboard links.
5. Expertise. Tie the project count to scroll progress, reaching 20+ when the final Expertise row reaches 55% of viewport height. Reverse on upward scroll and show the final value immediately with reduced motion. Combine the stack and expertise in seven rows. Keep technologies including MySQL visible and reveal practical examples and project links on demand. Expandable disciplines animate height and opacity on open, close and switching rows. Support keyboard and touch, with case study links for each skill.
6. Education. Show the college degree, school and dates alongside seven expandable awards and leadership entries. Follow with STEM at Liceo De La Salle (2021–2023), High Honors and Gold L in Grade 12, and Silver L for Grades 11 and 12. Pin school information as a unit on large screens. Keep the Expertise heading and count together.
7. Contact. Animate the dither field behind Let’s talk while visible. Keep a static fallback for reduced motion and missing WebGL. Show kur0gir1.dev@gmail.com with mail and copy actions. Give feedback on success and a manual copy fallback on failure.
8. Footer. [GitHub](https://github.com/kur0gir1), [LinkedIn](https://www.linkedin.com/in/gilbert-lerion-62352833b/), résumé and back to top. No contact backend.

The 20+ figure is a conservative project count as of 16 December 2026. Count the 12 listed entries plus Campus Lost and Found, EventSync, BluePH, Student Management, Electrify, EBook Library, PayrollDB and Floor Plan and Furniture Builder. Count related repositories only once.

## Project register

Each slug below resolves at /work/{slug}/. Keep case study data in one typed module shared by listings, details, related links and metadata. Each page identifies the role, problem, decisions, outcome, relevant media and available public destinations. Never infer business metrics or claim team work as individual work.

| # | Project and slug | Credit and story | Public destinations |
|---|---|---|---|
| 01 | Assetory · assetory | Team project. Gilbert led architecture, development and UI/UX. Cover asset forms, reports, database fixes, Flutter scanner and access control. | [Web](https://ppgs-assetory.vercel.app) · [Mobile](https://ppgs-assetory-mobile.vercel.app) · [Mobile source](https://github.com/kur0gir1/PPGS-Asset-Management-Mobile) |
| 02 | ÁSPILOS · aspilos | Solo developer. Flutter RPG with procedural ink combat, class mastery and persistent progression. | [Source](https://github.com/kur0gir1/aspilos) |
| 03 | Monolith · monolith | Solo developer. Rust, Tauri, Axum and React. Local indexing, FFmpeg streaming and synchronized playback. | [Source](https://github.com/kur0gir1/monolith-rust) |
| 04 | ZeroDay Protocol · zeroday | Solo developer. A browser quiz uses shifting timers, shuffled answers and visual glitches as mechanics. | [Play](https://zeroday-mu.vercel.app) · [Source](https://github.com/kur0gir1/ZeroDay) |
| 05 | Enia · enia | Co-developed by Gilbert Lerion. Flutter and Firebase attendance for La Consolacion College Bacolod. Distinguish Gilbert’s branding, geofence picker, QR printing, notifications and Android updates from team features like offline sync. | [Website](https://lccb-enia.web.app) |
| 06 | Cryptolance · cryptolance | Solo UI/UX designer. Figma prototype of a Web3 freelance platform for Filipinos. Discuss hierarchy, blue gradients and design choices. | [Prototype](https://www.figma.com/proto/LRVU6gPjXZr94HnrZS6GOi/Cryptolance?page-id=0%3A1&node-id=193-11529&starting-point-node-id=193%3A11529&t=tnpdL4P7xn5ZFZWl-1) |
| 07 | G! · g | Solo developer and UI/UX designer. React Native, Expo, TypeScript, Firebase. Turn plans with friends into quests with scheduling, circles and photo proof. | No public build confirmed |
| More work | Bingo Collection · bingo | Solo developer and event operator. Gilbert generated revenue and ran the software at events. LCCB Alumni Homecoming in 2025 and 2026, BMEG and Bata National High School in 2025. No revenue amount claimed. | [Source](https://github.com/kur0gir1/bingo) and all five demos below |

Bingo demos include [SIPD Card](https://sipd-bingo.vercel.app), [BATA](https://bata-bingo.vercel.app), [Number Generator](https://bingo-numbers.vercel.app), [1000 Bingo](https://1000-bingo.vercel.app) and [BMEG](https://bmeg-superbingo.vercel.app).

See more work includes [Bingo Collection](/work/bingo/), [Ctrl+Map](https://ctrl-map.web.app/) (Mappers, private source), [DesignSpace](https://designspace-orcin.vercel.app), [Talarak Foundation](https://talarak.vercel.app) and [Password Generator](https://base-password-generator.vercel.app). Exclude Score Tabulation, JS-OOP, Base Bingo, Rock Paper Scissors and Word Scramble.

**Privacy.** Assetory Web, Enia, G!, DesignSpace and Talarak Foundation have private sources. Use public links, safe architectural explanations and sanitized screenshots with sample data. Never expose private links, source, credentials or personal records. Prefer real screenshots, recordings and Figma previews. Label illustrations when substituting for unavailable captures.

## Visual and motion design

- Black ground, off-white text, silver secondary text, strong negative space. Oversized Space Grotesk headings, Manrope prose, Geist Mono labels and numbers. Use fluid scales, generous gutters and thin dividers. Preserve the colors of project media.
- Keep the kur0gir1 wordmark, K0 navigation logo and favicon. Use a translucent navigation layer that blurs content beneath it and fades gradually at the bottom. Keep the links crisp.
- Use ordered dithering for the hero. Exclude the metal sculpture, stars and Y2K graphics. Show a static image immediately and transition to the Three.js shader when available. Dim the pattern behind small text and pause offscreen rendering.
- Use Lenis for smooth desktop wheel scrolling and GSAP for parallax, the manifesto fill and row entrances. Keep native touch scrolling. Track the pointer immediately with the dot and let the ring settle within 220 ms. Animate the ring into a project label on hover. Keep magnetic buttons subtle. Silent throughout.
- Reduced motion uses static artwork, native navigation and stationary controls without parallax, scrambling or animated transitions. Missing WebGL must never block content. On narrow screens stack content, retain tap targets and avoid horizontal overflow.

## Architecture and delivery

Astro generates static HTML for the homepage and each project. React handles interactive islands, Three.js renders the dither field, and GSAP controls scroll effects. Load expensive code only where needed. Prefer native browser features for navigation, disclosure and scrolling. These choices keep links indexable and the reading path independent of JavaScript. Use Vercel for hosting. Generate distinct titles, descriptions, canonical URLs, social previews and a sitemap from the production origin.

Provide a separate accessible, selectable, single-column PDF résumé suitable for applicant tracking systems. Include public contact details, Bacolod City, Philippines, verified skills, selected projects, leadership, awards and education. Keep the original CV unchanged. Exclude private phone, alternate email and home address.

## Roadmap and acceptance

- [x] Record the approved scope and project register.
- [x] Build static routes, project data, archive and contact actions. Verify seven featured links and five archive entries.
- [x] Implement the dither scene, transitions, responsive layouts and interaction states. Test forward, back, reload, touch, keyboard, reduced motion and missing WebGL.
- [x] Prepare media and the developer résumé. Check extracted PDF text and visually review each page. Confirm public files contain no private records.
- [x] Verify production build, metadata, sitemap and previews. Inspect at 390, 768 and 1440 px, with no clipped text, inaccessible links or scroll traps.
- [ ] Measure a production deployment. Target LCP ≤ 2.5 s, CLS ≤ 0.1 and INP ≤ 200 ms at the 75th percentile when real traffic is available. Lazy-load below-fold media and defer 3D.
- [x] Confirm public origin, verify destinations and publish to Vercel when authorized. (`https://kur0gir1-dev.vercel.app`, backed by `https://github.com/kur0gir1/kur0gir1-portfolio`.)

## Decision log and outstanding work

14 December 2026 — Adopted the hybrid parallax homepage and standalone routes to support both exploratory browsing and recruiter deep links. Promoted Cryptolance, G! and Bingo to bring Selected Work to eight. Chose independent résumé and reduced-motion paths for privacy and accessibility.

14 December 2026 — Gilbert requested a quieter emblem while retaining the design. Simplified the sculpture, softened its reflections and reduced its size. Replaced the Cryptolance link with the shared starting frame and confirmed it in a signed-out browser.

16 December 2026 — Changed Selected Work to compact cards with a subdued dither texture and retained the case study transitions.

16 December 2026 — Adopted the Selected Work terminal, fixed sticky heading overlap and added senior high honors from the CV. The repeated Grade 11 Silver L entry is listed once.

16 December 2026 — Replaced Archive with See more work, expanded About and animated the contact background. Render the portrait with `node tools/portrait.mjs <path-to-IMG_6176.jpg>`. Keep the original outside the public folder.

16 December 2026 — Use original project logos in Selected Work. Keep Bingo’s case study in Archive and link Ctrl+Map to its public app. The cursor dot follows immediately. The ring trails by up to 14 px and settles over 220 ms.

16 December 2026 — Removed dithering from all text and reduced the hero background intensity by 15%. Keep dithering on the hero and Contact backgrounds. Reveal full color on hover, keyboard focus or press. Keep case study screenshots clear.

14 December 2026 — Replaced the large sculpture and subsequent Y2K exploration with a monochrome dither hero. Retained the original logo. Switched Selected Work to a compact timeline and added glass navigation, scroll-linked type, smooth disclosures and a synchronized global cursor.

## Development and verification

Use Node 22.22 or a compatible newer version. Run `npm ci` and `npx playwright install chromium` when setting up a new checkout.

| Command | Purpose |
|---|---|
| `npm run dev` | Start Astro locally. |
| `npm run resume` | Generate the single-page PDF from `tools/resume.html`. Verify links, text extraction and page count after editing. |
| `npm run check` | Run Astro and TypeScript diagnostics. |
| `npm run build` | Produce the static site and sitemap in `dist/`. |
| `npm run preview -- --host 127.0.0.1 --port 4322` | Serve the production build locally. |
| `npm test` | With preview running, run Chromium checks against port 4322 or TEST_URL. |

### Files and responsibilities

- `src/Layout.astro` owns page metadata, the client router, navigation and footer. `src/pages/index.astro` and `src/pages/work/[slug].astro` render content from `src/projects.ts`. Update the register here whenever the project data changes.
- `src/Accordion.tsx` enhances native disclosures. `src/motion.ts` manages GSAP, pointer interactions, local time in Bacolod, copy feedback and focus restoration. Astro view transitions share a unique cover name between the list and project routes.
- `src/artwork.ts` runs the dither shader. `public/logos/` holds the featured marks, including the original Cryptolance logo supplied by Gilbert. `src/style.css` controls type, layout and motion overrides. Refresh the static fallback in `public/dither.png` and social preview in `public/social.jpg` after redesigning the hero.
- `public/media/` includes landing page captures, a Figma preview, the ÁSPILOS chapter render, a Monolith interface capture with sample content, original G! branding and a user-triggered ZeroDay effect clip. G! has no verified public demo. Add gameplay or walkthroughs only from public-safe material.

### Latest local checks

The static build includes nine pages and nine sitemap entries. Type checks passed. Chromium covered 320, 390, 768 and 1440 px, all eight project routes, copy email, keyboard controls, touch navigation, reduced motion, missing WebGL, refresh and back navigation with focus restoration. Browser tests also check cursor alignment during rapid movement and preview expansion, the reversible About fill, grid height and intermediate disclosure heights. Local media and social image paths resolved. The public PDF has one page and extractable text.

### Launch work

Set SITE_URL to the final HTTPS origin or use Vercel’s production project URL (`https://kur0gir1-dev.vercel.app`). Rebuild and check canonical URLs and public link access before launch. Verify performance on physical phones and other browsers. The dynamically loaded Three.js bundle exceeds the 500 kB minified chunk warning threshold. No field performance measurement has been made yet.
