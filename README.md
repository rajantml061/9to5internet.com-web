# 9to5Internet.com — Headless WordPress + Astro on Cloudflare Pages

Complete starter repository replicating the 9to5Google editorial layout, dark/light theme, SEO `NewsArticle` schema, AdSense slots, affiliate deal cards, dynamic XML sitemap, RSS feed, and an AI RSS-to-WordPress draft publisher.

## Folder Structure
- `src/pages/index.astro` — Main news stream + sticky sidebar ad
- `src/pages/[slug].astro` — Single article view with `NewsArticle` JSON-LD & automatic paragraph-2 ad injection
- `src/pages/category/[slug].astro` — Category archive pages (`/category/ai`, `/category/apps`, etc.)
- `src/pages/sitemap.xml.ts` & `src/pages/rss.xml.ts` — Live SEO sitemap & RSS feed
- `src/components/AffiliateBox.astro` — Product deal card for affiliate links
- `src/components/AdSlot.astro` — Responsive Google AdSense container
- `automation/ai-publisher.mjs` — Zero-dependency Node script that parses RSS feeds, generates SEO articles via AI, and pushes drafts to WordPress REST API

## Quick Deploy
1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env` and set `PUBLIC_WP_API_URL=https://cms.9to5internet.com/wp-json/wp/v2`
3. Push this folder to GitHub and connect it to **Cloudflare Pages** (Framework preset: `Astro`, Build command: `npm run build`, Output directory: `dist`).
