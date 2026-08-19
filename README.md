# Lunex Newsletter Build History

This project was built as a Swiss-minimalist, space-focused editorial newsletter inspired by the brief in the project prompt. It started as a clean Next.js foundation and evolved into a content-driven publication layout for a space company newsroom.

## Project Goal

Create a space publication that feels like a modern editorial journal:
- strict Swiss grid and typography system
- clean monochrome palette with one blue accent
- homepage story cards
- category filtered pages
- article detail page with a journal/news reading structure
- flexible content model for future updates

---

## Build Timeline and Iterations

### 1. Initial project setup
- Created a new Next.js app using App Router and Tailwind
- Installed the base app structure and default dependencies
- Set up the workspace in the Lunex project folder

### 2. Content model foundation
- Added a reusable content structure in `lib/content.ts`
- Defined article objects with:
  - title
  - deck
  - categories
  - publication date
  - author
  - hero image
  - body content
- Added taxonomy categories:
  - Analog Astronaut Missions
  - COSPAR
  - Lunar Rover / Architecture
  - Solar Eclipse Details
  - Business Development

### 3. Homepage implementation
- Built a magazine-style homepage with a grid of article cards
- Included a featured lead story section
- Added category tags and clickable routing to category pages
- Kept the design minimal, spacious, and grid-based

### 4. Article page implementation
- Created the article detail route with metadata and hero image
- Added the byline area, share controls, and body reading column
- Built the article layout as a clean journal-reading experience
- Kept no sidebar, no promo module, and no distracting extras

### 5. Category pages
- Added filtered category listing pages using the same card system
- Enabled direct routing from article/ homepage category labels
- Ensured site consistency across the publication

### 6. Swiss minimalist visual refinement
- Established a restrained design system based on the brief:
  - warm/off-white background
  - near-black typography
  - single blue accent
  - subtle hairline dividers
  - no shadows, gradients, or overlays
- Applied strict spacing and typographic hierarchy
- Kept the system clean and editorial rather than decorative

### 7. Layout adjustment iteration
- Refined the article headline composition to better match the reference image
- Adjusted the article header to be a left-aligned editorial layout rather than a boxed centered style
- Reduced the headline size and matched the reference rhythm more closely
- Kept the structure minimal and closer to a real publication layout

### 8. Author standardization
- Updated article authors to a consistent name throughout the content model:
  - Vrushali Chittaranjan

### 9. Current status
- Site is functioning as a polished editorial newsletter prototype
- Homepage, article pages, and category pages are all wired up
- Content is modular and easy to extend as more stories are added
- Project is ready to be published and deployed

---

## Current Technical Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Static generation for article and category pages
- Content-first architecture for easy future additions

---

## Project Structure

```bash
lunex-site/
├── app/
│   ├── article/[slug]/page.tsx
│   ├── category/[slug]/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   └── page.tsx
├── lib/
│   └── content.ts
├── package.json
├── README.md
├── next.config.ts
├── tsconfig.json
└── public/
```

---

## Notes

This build is intentionally minimal and editorial rather than over-designed. The focus has been on clarity, whitespace, grid discipline, and publication readability while preserving the project’s ability to grow with additional stories and categories.

The site is designed to evolve naturally as more content is published and as the newsroom identity becomes more specific over time.

---

## Next Recommended Step

Publish the project to a public Git repository and deploy it with Vercel so it becomes live for everyone to view.

---

## Iteration Log: EuroMoonMars and COSPAR Feature

### 10. Brand identity update
- Added a shared site header used by the homepage, article pages, and category pages.
- Added the Lunex and EuroMoonMars identity beside one another in the navigation lockup.
- Kept the treatment compact and editorial so the brand does not compete with article headlines.

### 11. Author image update
- Added the supplied Vrushali Chittaranjan portrait to the local `public/` assets.
- Updated every article data record to use the same author portrait.
- Preserved the existing author name and article metadata structure for future editorial updates.

### 12. COSPAR article update
- Replaced the placeholder COSPAR story with a reported experience feature based on Nitya Palekar's COSPAR conference report.
- Added context from the official COSPAR 2026 programme and assembly information.
- Covered the Florence setting, the in-person international format, life sciences, astrobiology, planetary protection, space radiobiology, bed-rest research, biotechnology, networking, and the International Space University presentation.
- Added a pull quote to create a clear editorial pause in the article body.

### 13. COSPAR imagery update
- Added the supplied COSPAR 2026 Florence group photograph as the feature cover image.
- Stored the image locally as `public/cospar-2026-florence.jpg` so it is included in Vercel builds and does not depend on an external image host.
- Stored the supplied author portrait locally as `public/vrushali-chittaranjan.png`.

### Source note

The COSPAR feature combines the supplied Nitya Palekar report with current public information from the official COSPAR 2026 website. The supplied photograph is credited in the article as courtesy of Nitya Palekar.
