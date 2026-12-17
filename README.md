# 9to5Internet.com — Zero-Hosting Astro News Site (Cloudflare Pages)

Self-contained 9to5Google-inspired tech news magazine built with Astro Content Collections. Runs completely free on Cloudflare Pages with zero external database or WordPress server required.

## Included Features
- **9to5-Style News Stream & Dark Mode:** Sticky header, category badges (`AI`, `Apps`, `Web`, `Deals`), and persistent light/dark theme toggle.
- **Built-In Markdown CMS (`src/content/posts/`):** Includes 4 ready-to-publish tech articles and full TypeScript schema validation.
- **SEO & Monetization Ready:** `NewsArticle` JSON-LD schema, dynamic `/sitemap.xml` and `/rss.xml`, AdSense slots (`AdSlot.astro`), affiliate deal cards (`AffiliateBox.astro`), plus `About`, `Privacy Policy`, and `Affiliate Disclosure` pages.
- **AI Article Generator (`automation/ai-publisher.mjs`):** Fetches RSS feeds, drafts SEO Markdown articles, and saves them directly to `src/content/posts/`.
