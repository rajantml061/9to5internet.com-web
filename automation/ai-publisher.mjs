/**
 * Automated AI News Research & Post Appender for 9to5Internet (src/data/posts.ts)
 * Deduplicates by slug/title and appends newly researched articles.
 */

import fs from 'node:fs';
import path from 'node:path';

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const FEED_URL = process.env.FEED_URL || process.argv[2] || 'https://www.theverge.com/rss/index.xml';
const CATEGORY = process.env.CATEGORY || process.argv[3] || 'AI';

if (!OPENAI_API_KEY) {
  console.error('Missing required env var: OPENAI_API_KEY');
  process.exit(1);
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')
    .slice(0, 70);
}

async function fetchLatestFeedItem(url) {
  const res = await fetch(url);
  const xml = await res.text();
  const itemMatch = xml.match(/<item>([\s\S]*?)<\/item>/) || xml.match(/<entry>([\s\S]*?)<\/entry>/);
  if (!itemMatch) throw new Error('No feed items found');

  const block = itemMatch[1];
  const title = (block.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1] || '').replace(/<!\[CDATA\[|\]\]>/g, '').trim();
  const link = (block.match(/<link[^>]*href="([^"]+)"/)?.[1] || block.match(/<link>([\s\S]*?)<\/link>/)?.[1] || '').trim();
  const summary = (block.match(/<description[^>]*>([\s\S]*?)<\/description>/)?.[1] || block.match(/<summary[^>]*>([\s\S]*?)<\/summary>/)?.[1] || '').replace(/<!\[CDATA\[|\]\]>/g, '').replace(/<[^>]*>?/gm, '').trim();

  return { title, link, summary };
}

async function generateArticleData(source) {
  const prompt = `You are a senior tech journalist writing for 9to5Internet.com in the crisp style of 9to5Google.
Based on this news tip, write an original SEO news article.

Source Headline: ${source.title}
Source URL: ${source.link}
Source Summary: ${source.summary}

Return strictly valid JSON with keys:
- "title": string
- "description": string (max 155 chars)
- "readTime": string like "3 min read"
- "paragraphs": array of 2-3 concise paragraph strings
- "bullets": array of 3 strings formatted as "Highlight Title: explanation"
- "take": string for the concluding "9to5Internet's Take"`;

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      response_format: { type: 'json_object' },
      messages: [{ role: 'user', content: prompt }],
    }),
  });

  const data = await res.json();
  return JSON.parse(data.choices[0].message.content);
}

(async () => {
  const postsFile = path.join('src', 'data', 'posts.ts');
  const current = fs.readFileSync(postsFile, 'utf8');

  const item = await fetchLatestFeedItem(FEED_URL);
  console.log(`Researching: ${item.title}`);
  const article = await generateArticleData(item);
  const slug = slugify(article.title);

  if (current.includes(`slug: '${slug}'`) || current.includes(`slug: "${slug}"`)) {
    console.log(`Post with slug "${slug}" already exists. Skipping.`);
    return;
  }

  const now = new Date().toISOString();
  const validCategories = ['AI', 'Apps', 'Web', 'Deals'];
  const safeCategory = validCategories.includes(CATEGORY) ? CATEGORY : 'AI';
  const svgCard = `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#090d16"/><stop offset="60%" stop-color="#172554"/><stop offset="100%" stop-color="#0284c7"/></linearGradient></defs><rect width="960" height="540" fill="url(#g)"/><circle cx="770" cy="130" r="160" fill="#38bdf8" fill-opacity="0.14"/><rect x="64" y="64" width="150" height="34" rx="6" fill="#38bdf8" fill-opacity="0.2" stroke="#38bdf8" stroke-opacity="0.5"/><text x="139" y="87" fill="#7dd3fc" font-family="system-ui,-apple-system,sans-serif" font-size="15" font-weight="800" text-anchor="middle" letter-spacing="1.5">${safeCategory.toUpperCase()} • BRIEFING</text><text x="64" y="240" fill="#ffffff" font-family="system-ui,-apple-system,sans-serif" font-size="38" font-weight="900">${article.title.slice(0, 42)}</text><text x="64" y="340" fill="#cbd5e1" font-family="system-ui,-apple-system,sans-serif" font-size="21">${article.description.slice(0, 68)}</text></svg>`)}`;

  const newEntry = `  {
    slug: ${JSON.stringify(slug)},
    title: ${JSON.stringify(article.title)},
    description: ${JSON.stringify(article.description)},
    pubDate: ${JSON.stringify(now)},
    author: '9to5Internet AI Desk',
    category: ${JSON.stringify(safeCategory)},
    readTime: ${JSON.stringify(article.readTime || '3 min read')},
    heroImage: ${JSON.stringify(svgCard)},
    sourceUrl: ${JSON.stringify(item.link || '')},
    paragraphs: ${JSON.stringify(article.paragraphs, null, 6)},
    bullets: ${JSON.stringify(article.bullets, null, 6)},
    take: ${JSON.stringify(article.take)},
  },
`;

  const updated = current.replace('export const posts: Post[] = [
', `export const posts: Post[] = [
${newEntry}`);
  fs.writeFileSync(postsFile, updated, 'utf8');
  console.log(`Added post "${article.title}" to ${postsFile}`);
})();
