# Tailwind CSS Migration & Pure React Component Report

## Summary

- **Total main pages migrated:** 25 standalone Next.js App Router TSX page components (each directly imports and renders typed React block components with structured props and zero `mainHtml` / HTML-string rendering):
  - `/` (`src/app/page.tsx`)
  - `/what-we-do` (`src/app/what-we-do/page.tsx`)
  - `/our-work` (`src/app/our-work/page.tsx`)
  - `/our-work/conferences`, `/our-work/professional-exhibition-organisers`, `/our-work/events`, `/our-work/integrated-live-experiences`, `/our-work/sponsorship-activation`, `/our-work/automotive`, `/our-work/defence-and-aerospace`, `/our-work/financial-services`, `/our-work/pharmaceutical`, `/our-work/technology` (10 explicit TSX page files under `src/app/our-work/*/page.tsx`)
  - `/work-with-us`, `/our-approach`, `/our-approach/quality-standards`, `/our-awards`, `/sustainability`, `/sustainability/sustainability-policy`, `/privacy-policy`, `/cookie-policy`, `/modern-slavery-statement`, `/corporate-social-responsibility`, `/terms-and-conditions`, `/news`
- **Total dynamic detail pages migrated:** 222
  - `/news/[slug]`: 190 article pages rendered via [NewsArticleTemplate.tsx](src/components/templates/NewsArticleTemplate.tsx) using structured `NewsEntry` (`body: RichNode[]`, `prevPost`, `nextPost`, `relatedPosts`) rendered with [RichText.tsx](src/components/RichText.tsx)
  - `/portfolio/[slug]`: 33 case-study pages rendered via [PortfolioDetailTemplate.tsx](src/components/templates/PortfolioDetailTemplate.tsx) mapping typed `PortfolioSection[]` directly to block components
- **Additional paginated & system routes migrated:** 35
  - `/news/page/[page]`: 32 paginated news routes rendered via [NewsPaginatedTemplate.tsx](src/components/templates/NewsPaginatedTemplate.tsx)
  - Loading, error, and 404 states: [loading.tsx](src/app/loading.tsx), [error.tsx](src/app/error.tsx), [not-found.tsx](src/app/not-found.tsx)
- **Total reusable components & blocks migrated:** 32 block components (across 31 files in `src/components/blocks/` including shared split/newsletter variants) + [RichText.tsx](src/components/RichText.tsx) + 3 templates + shared chrome (`SiteHeader`, `SiteFooter`, `SiteRuntime`).
- **HTML injection (`PageShell` / `mainHtml` / `html-ast` / `dangerouslySetInnerHTML`) status:** Completely removed. Zero runtime HTML parsing or `mainHtml` fields remain in `src/`.

---

## Tailwind Dependencies Installed & Configuration

- **Installed (`devDependencies` in `package.json`):**
  - `tailwindcss`: `^4.3.5`
  - `@tailwindcss/turbopack`: `^4.3.5`
- **Configuration:**
  - [next.config.ts](next.config.ts): Configured `turbopack.rules['*.css']` with `@tailwindcss/turbopack`.
  - [src/app/globals.css](src/app/globals.css): Defined `@theme` tokens matching the Maxx Business Media palette (`maxx-primary` `#05010f`, `maxx-secondary` `#1e1a27`, `maxx-tertiary` `#37343f`, `maxx-purple` `#a97cca`, `maxx-dark-purple` `#6713d2`, `maxx-warm-yellow` `#f2c418`, `maxx-gold` `#fdb913`, `maxx-teal` `#58b7b2`, `maxx-pink` `#ac3c73`, `maxx-lighter-pink` `#cc208e`, `maxx-blue` `#262154`, etc.), custom breakpoints (`sm: 576px`, `md: 768px`, `lg: 992px`, `xl: 1200px`, `2xl: 1600px`), `Plus Jakarta Sans` & `Mulish` typography scale, `.site-container` / `.site-container-xl` utilities, and `.maxx-prose` / `.maxx-article-prose`.

---

## Reusable Block Components & Structured Types

All blocks in `src/components/blocks/` accept explicit typed React props defined in [src/lib/block-types.ts](src/lib/block-types.ts):

1. `HeroBanner.tsx`
2. `BannerStats.tsx`
3. `DisplayText.tsx`
4. `SingleColumnBlock.tsx`
5. `TwoColumnsBlock.tsx` (`TwoColumnsBlock`, `CommitmentBlock`, `FullwidthSplitBlock`)
6. `ThreeColumnsBlock.tsx`
7. `TwoColumnContentMedia.tsx` (full-bleed & `--contained-split` variants, click-to-mount video embed)
8. `ButtonBlock.tsx`
9. `TableBlock.tsx`
10. `ServiceGridBlock.tsx`
11. `FullWidthMediaBlock.tsx` (image, parallax, HTML5 video play/pause, YouTube/Vimeo embed)
12. `LogoCarouselBlock.tsx` (Swiper freeMode infinite marquee)
13. `AwardsCarouselBlock.tsx` (Swiper 1/2/4/6 breakpoints, equal-height flex cards, level baseline alignment, scoped pagination)
14. `ProcessStepsBlock.tsx` (Swiper 1/2/4 breakpoints + scoped pagination)
15. `TestimonialBlock.tsx` (Swiper 1/2 breakpoints + prev/next controls)
16. `ScrollAnimatedServices.tsx` (GSAP ScrollTrigger pinned stacking cards on `lg+`)
17. `StackedCardsBlock.tsx` (GSAP ScrollTrigger sticky navigation + active panel tracking)
18. `WorkGridBlock.tsx` (React state category/sector filtering & load more; sector ID map covering `33`, `35`, `36`, `37`, `38`)
19. `ProjectGridBlock.tsx` (case study cards + related projects load more)
20. `IconTextGrid.tsx`
21. `MasonryImageGrid.tsx` (asymmetric 2-column breakout parallax grid)
22. `ImageGalleryBlock.tsx` (hover/click expanding horizontal gallery)
23. `FaqAccordionBlock.tsx` (React state accordion with gradient borders — replaces Bootstrap Collapse)
24. `CoreValuesBlock.tsx`
25. `CompanyHistoryBlock.tsx` (timeline cards, bordered/gradient cards, 2-column text block)
26. `VacanciesBlock.tsx` (React state visibility toggle & employment-type filter)
27. `WorkHereBlock.tsx` (GSAP scroll-triggered left/right quote cards)
28. `ContentCardSidebarBlock.tsx` (GSAP scroll-triggered card/sidebar reveal)
29. `AwardsTimelineBlock.tsx` (year brackets, curved connectors, side parallax images, award tier badges)
30. `GlobalNetworkBlock.tsx`
31. `BlogListingBlock.tsx` & `NewsletterSubscribePanel` (featured article, 3-column grid, React state load more)
32. `CaseStudyMetaBlock.tsx`

---

## Files & CSS Removed or Retained

- **Removed legacy CSS & HTML-parsing layer:**
  - Legacy monolithic Bootstrap 5.3.8 + WordPress theme + Font Awesome CSS bundle (removed)
  - `src/styles/wp-globals.css` (WordPress block library & CF7 inline CSS)
  - `src/styles/theme-overrides.css`
  - `src/types/bootstrap.d.ts`
  - `src/data/pages.json` (content moved into standalone TSX page components)
  - `src/lib/html-ast.ts`, `src/lib/page-helpers.tsx`
  - `src/components/PageShell.tsx`, `src/components/PageSections.tsx`, `src/components/RichContent.tsx`
  - `src/app/our-work/[slug]/page.tsx` (replaced by 10 explicit TSX routes under `src/app/our-work/*/page.tsx`)
- **Converted structured data:**
  - [src/data/news.json](src/data/news.json): 190 news entries converted from `mainHtml` strings to structured `body: RichNode[]`, `prevPost`, `nextPost`, and `relatedPosts`.
  - [src/data/portfolio.json](src/data/portfolio.json): 33 portfolio entries converted from `mainHtml` strings to structured `sections: PortfolioSection[]`.
- **Retained styling:**
  - [src/app/globals.css](src/app/globals.css): Tailwind v4 entry point, `@theme` design tokens, typography base rules, HubSpot external embed overrides, and Swiper pagination/free-mode rules.
  - `swiper/css/bundle` (imported in [src/app/layout.tsx](src/app/layout.tsx)): Required third-party CSS for Swiper v14 carousel layouts.

---

## Remaining Legacy Styling & Dependencies

- **External HubSpot form CSS** in `src/app/globals.css` (`#footer-contact .hs-form-html`, `#newsletter-subscribe-form .hs-form-html`, `.blog-subscribe-form .hs-form-html`, `.grecaptcha-badge`): Required because `https://js.hsforms.net/forms/embed/developer/19610804.js` injects external form DOM at runtime.
- **Unused npm packages in `package.json`:** `bootstrap` and `@popperjs/core` are no longer imported anywhere in `src/`, and Font Awesome CSS/fonts are no longer loaded (replaced by inline SVGs). They were left in `package.json` to avoid modifying unrelated dependencies.

---

## Build & Verification Results

- **Legacy reference scan (`Select-String` across `src/`):** 0 matches for `mainHtml`, `html-ast`, `PageSections`, `RichContent`, `page-helpers`, `pages.json`, `dangerouslySetInnerHTML`, or `getPage(`.
- **TypeScript check (`npx tsc --noEmit`):** Exited with code 0 (0 errors).
- **Production build (`npm run build`):** Exited with code 0 (`Next.js 16.5.1 (Turbopack)`), compiling and generating all **281/281** static & SSG pages.
- **Production server smoke test (`next start -p 3099`):** Verified HTTP `200` and compiled Tailwind CSS stylesheet (`/_next/static/chunks/043wimd8kvphk.css`, 107,024 bytes) across all 30 probed routes (all 25 main routes, `/news/page/1`, `/news/page/32`, `/news/event-technology-should-support-the-experience-not-become-it`, `/portfolio/diemex-international-die-mould-exhibition`, and `/portfolio/indiametexpo-precision-metrology-measurement-expo`).

---

## Known Issues

- **Live Browser Visual Verification:** Chrome DevTools MCP was unavailable during this session because Chrome was not running with remote debugging enabled. Responsive layout behavior across `375px`, `430px`, `768px`, `1366px`, and `1920px` was preserved via the exact `@theme` breakpoints (`576px`, `768px`, `992px`, `1200px`, `1600px`), containers, and Tailwind component classes, and verified via TypeScript, full SSG production build (`281/281`), and SSR HTTP + CSS smoke tests rather than interactive visual inspection.
